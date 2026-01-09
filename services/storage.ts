import * as SecureStore from "expo-secure-store";

const KEYS = {
  ACCESS_TOKEN: "msmp_access_token",
  REFRESH_TOKEN: "msmp_refresh_token",
  EXPIRES_AT: "msmp_expires_at",
  USER: "msmp_user",
} as const;

// Store access token
export async function setAccessToken(token: string): Promise<void> {
  await SecureStore.setItemAsync(KEYS.ACCESS_TOKEN, token);
}

// Get access token
export async function getAccessToken(): Promise<string | null> {
  return await SecureStore.getItemAsync(KEYS.ACCESS_TOKEN);
}

// Store refresh token
export async function setRefreshToken(token: string): Promise<void> {
  await SecureStore.setItemAsync(KEYS.REFRESH_TOKEN, token);
}

// Get refresh token
export async function getRefreshToken(): Promise<string | null> {
  return await SecureStore.getItemAsync(KEYS.REFRESH_TOKEN);
}

// Store token expiration
export async function setExpiresAt(expiresAt: number): Promise<void> {
  await SecureStore.setItemAsync(KEYS.EXPIRES_AT, expiresAt.toString());
}

// Get token expiration
export async function getExpiresAt(): Promise<number | null> {
  const value = await SecureStore.getItemAsync(KEYS.EXPIRES_AT);
  return value ? parseInt(value, 10) : null;
}

// Store user data
export async function setUser(user: object): Promise<void> {
  await SecureStore.setItemAsync(KEYS.USER, JSON.stringify(user));
}

// Get user data
export async function getUser<T>(): Promise<T | null> {
  const value = await SecureStore.getItemAsync(KEYS.USER);
  return value ? JSON.parse(value) : null;
}

// Clear all auth data
export async function clearAuthData(): Promise<void> {
  await Promise.all([
    SecureStore.deleteItemAsync(KEYS.ACCESS_TOKEN),
    SecureStore.deleteItemAsync(KEYS.REFRESH_TOKEN),
    SecureStore.deleteItemAsync(KEYS.EXPIRES_AT),
    SecureStore.deleteItemAsync(KEYS.USER),
  ]);
}

// Check if tokens exist
export async function hasTokens(): Promise<boolean> {
  const token = await getAccessToken();
  return !!token;
}

// Check if token is expired
export async function isTokenExpired(): Promise<boolean> {
  const expiresAt = await getExpiresAt();
  if (!expiresAt) return true;

  // Consider expired if within 5 minutes of expiration
  const bufferMs = 5 * 60 * 1000;
  return Date.now() >= expiresAt - bufferMs;
}
