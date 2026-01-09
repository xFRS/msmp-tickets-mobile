import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import * as Crypto from "expo-crypto";
import { AZURE_AD_CONFIG } from "@/utils/constants";
import * as storage from "./storage";
import type { AuthSession as AuthSessionType, User } from "@/types";

// Complete auth session for web browser redirect
WebBrowser.maybeCompleteAuthSession();

// Azure AD endpoints
const discovery = {
  authorizationEndpoint: `https://login.microsoftonline.com/${AZURE_AD_CONFIG.tenantId}/oauth2/v2.0/authorize`,
  tokenEndpoint: `https://login.microsoftonline.com/${AZURE_AD_CONFIG.tenantId}/oauth2/v2.0/token`,
  revocationEndpoint: `https://login.microsoftonline.com/${AZURE_AD_CONFIG.tenantId}/oauth2/v2.0/logout`,
};

// Redirect URI for OAuth callback
const redirectUri = AuthSession.makeRedirectUri({
  scheme: "msmp-tickets",
});

// Generate code verifier for PKCE
async function generateCodeVerifier(): Promise<string> {
  const randomBytes = await Crypto.getRandomBytesAsync(32);
  return Array.from(randomBytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// Generate code challenge from verifier
async function generateCodeChallenge(verifier: string): Promise<string> {
  const digest = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    verifier,
    { encoding: Crypto.CryptoEncoding.BASE64 }
  );
  // Convert to URL-safe base64
  return digest.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// Sign in with Microsoft
export async function signIn(): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    // Generate PKCE values
    const codeVerifier = await generateCodeVerifier();
    const codeChallenge = await generateCodeChallenge(codeVerifier);

    // Create auth request
    const authRequest = new AuthSession.AuthRequest({
      clientId: AZURE_AD_CONFIG.clientId,
      scopes: AZURE_AD_CONFIG.scopes,
      redirectUri,
      codeChallenge,
      codeChallengeMethod: AuthSession.CodeChallengeMethod.S256,
      prompt: AuthSession.Prompt.SelectAccount,
    });

    // Start auth flow
    const result = await authRequest.promptAsync(discovery);

    if (result.type !== "success" || !result.params.code) {
      return {
        success: false,
        error: result.type === "cancel" ? "User cancelled" : "Auth failed",
      };
    }

    // Exchange code for tokens
    const tokenResult = await AuthSession.exchangeCodeAsync(
      {
        clientId: AZURE_AD_CONFIG.clientId,
        code: result.params.code,
        redirectUri,
        extraParams: {
          code_verifier: codeVerifier,
        },
      },
      discovery
    );

    if (!tokenResult.accessToken) {
      return { success: false, error: "No access token received" };
    }

    // Calculate expiration time
    const expiresAt = Date.now() + (tokenResult.expiresIn || 3600) * 1000;

    // Store tokens
    await storage.setAccessToken(tokenResult.accessToken);
    if (tokenResult.refreshToken) {
      await storage.setRefreshToken(tokenResult.refreshToken);
    }
    await storage.setExpiresAt(expiresAt);

    // Fetch user profile from Microsoft Graph
    const userProfile = await fetchUserProfile(tokenResult.accessToken);
    if (userProfile) {
      await storage.setUser(userProfile);
    }

    return { success: true };
  } catch (error) {
    console.error("Sign in error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

// Fetch user profile from Microsoft Graph
async function fetchUserProfile(
  accessToken: string
): Promise<Partial<User> | null> {
  try {
    const response = await fetch("https://graph.microsoft.com/v1.0/me", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) return null;

    const data = await response.json();

    return {
      id: data.id,
      name: data.displayName,
      email: data.mail || data.userPrincipalName,
      image: null, // MS Graph doesn't return image URL directly
    };
  } catch (error) {
    console.error("Failed to fetch user profile:", error);
    return null;
  }
}

// Refresh access token
export async function refreshTokens(): Promise<boolean> {
  try {
    const refreshToken = await storage.getRefreshToken();
    if (!refreshToken) return false;

    const tokenResult = await AuthSession.refreshAsync(
      {
        clientId: AZURE_AD_CONFIG.clientId,
        refreshToken,
      },
      discovery
    );

    if (!tokenResult.accessToken) return false;

    const expiresAt = Date.now() + (tokenResult.expiresIn || 3600) * 1000;

    await storage.setAccessToken(tokenResult.accessToken);
    if (tokenResult.refreshToken) {
      await storage.setRefreshToken(tokenResult.refreshToken);
    }
    await storage.setExpiresAt(expiresAt);

    return true;
  } catch (error) {
    console.error("Token refresh error:", error);
    return false;
  }
}

// Get valid access token (refreshes if needed)
export async function getValidAccessToken(): Promise<string | null> {
  const isExpired = await storage.isTokenExpired();

  if (isExpired) {
    const refreshed = await refreshTokens();
    if (!refreshed) return null;
  }

  return await storage.getAccessToken();
}

// Sign out
export async function signOut(): Promise<void> {
  await storage.clearAuthData();

  // Optionally open logout URL in browser
  try {
    await WebBrowser.openBrowserAsync(
      `${discovery.revocationEndpoint}?post_logout_redirect_uri=${encodeURIComponent(redirectUri)}`
    );
  } catch (error) {
    // Ignore errors, user is already signed out locally
  }
}

// Check if user is authenticated
export async function isAuthenticated(): Promise<boolean> {
  const hasTokens = await storage.hasTokens();
  if (!hasTokens) return false;

  const isExpired = await storage.isTokenExpired();
  if (isExpired) {
    // Try to refresh
    return await refreshTokens();
  }

  return true;
}

// Get current session
export async function getSession(): Promise<AuthSessionType | null> {
  const [accessToken, refreshToken, expiresAt, user] = await Promise.all([
    storage.getAccessToken(),
    storage.getRefreshToken(),
    storage.getExpiresAt(),
    storage.getUser<AuthSessionType["user"]>(),
  ]);

  if (!accessToken || !user) return null;

  return {
    accessToken,
    refreshToken,
    expiresAt: expiresAt || 0,
    user,
  };
}
