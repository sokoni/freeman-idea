export type UserRole = "student" | "staff" | "institution_admin" | "platform_admin";

export interface UserSession {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  university_id?: string;
  is_verified: boolean;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}

const ACCESS_TOKEN_KEY = "pathway_access_token";
const REFRESH_TOKEN_KEY = "pathway_refresh_token";
const USER_KEY = "pathway_user";

// Save Tokens & User Session
export function setAuthSession(tokens: AuthTokens, user: UserSession) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACCESS_TOKEN_KEY, tokens.access_token);
  localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh_token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));

  // Set HTTP Cookie for Next.js Middleware route protection
  document.cookie = `pathway_role=${user.role}; path=/; max-age=604800; SameSite=Lax`;
  document.cookie = `pathway_token=${tokens.access_token}; path=/; max-age=1800; SameSite=Lax`;
}

// Retrieve Access Token
export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

// Retrieve Current User Session
export function getCurrentUser(): UserSession | null {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem(USER_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
}

// Logout & Clear Session
export function clearAuthSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  document.cookie = "pathway_role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  document.cookie = "pathway_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
}

// Get Auth Headers for API Requests
export function getAuthHeaders(): Record<string, string> {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}
