import type {
  ChatMessage,
  Conversation,
  Listing,
  MeUser,
  MetaPayload,
  PaginatedResponse,
  PendingReview,
  PublicUser,
  StudentRequest,
} from "./types";

const ACCESS_KEY = "cm_access_token";
const REFRESH_KEY = "cm_refresh_token";

export function getApiOrigin(): string {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, "");
  if (typeof window !== "undefined") {
    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      return `${window.location.protocol}//${window.location.hostname}:8000`;
    }
    return window.location.origin;
  }
  return "http://127.0.0.1:8000";
}

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_KEY);
}

export function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_KEY);
}

export function setTokens(access: string, refresh?: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACCESS_KEY, access);
  if (refresh) localStorage.setItem(REFRESH_KEY, refresh);
}

export function clearTokens() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

export function getWsBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_WS_URL) return process.env.NEXT_PUBLIC_WS_URL.replace(/\/$/, "");
  if (typeof window !== "undefined") {
    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      return `${proto}//${window.location.hostname}:8000`;
    }
    return `${proto}//${window.location.host}`;
  }
  return "ws://127.0.0.1:8000";
}

async function tryRefreshToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  const refresh = localStorage.getItem(REFRESH_KEY);
  if (!refresh) return null;
  try {
    const res = await fetch(`${getApiOrigin()}/api/v1/auth/token/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });
    if (!res.ok) {
      clearTokens();
      return null;
    }
    const data = await res.json();
    if (data.access) {
      setTokens(data.access, data.refresh);
      return data.access;
    }
  } catch {
    return null;
  }
  return null;
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  retryOn401 = true
): Promise<T> {
  const token = getAccessToken();
  const headers = new Headers(options.headers || {});
  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(`${getApiOrigin()}/api/v1${path}`, { ...options, headers });

  if (res.status === 401 && retryOn401 && !path.startsWith("/auth/login")) {
    const refreshed = await tryRefreshToken();
    if (refreshed) {
      return apiFetch<T>(path, options, false);
    }
  }

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const errBody = await res.json();
      if (typeof errBody?.detail === "string") {
        message = errBody.detail;
      } else if (typeof errBody === "object" && errBody !== null) {
        const firstVal = Object.values(errBody)[0];
        if (Array.isArray(firstVal) && firstVal[0]) message = String(firstVal[0]);
      }
    } catch {
      // ignore non-json error
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export interface AuthResponse {
  access: string;
  refresh: string;
  needs_onboarding: boolean;
  user: MeUser;
  verification_sent?: boolean;
  dev_verification_code?: string;
}

export const api = {
  getMeta: () => apiFetch<MetaPayload>("/meta/"),

  authRegister: (payload: {
    email: string;
    password: string;
    password_confirm: string;
    full_name?: string;
    university_slug?: string | null;
  }) =>
    apiFetch<AuthResponse>("/auth/register/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  authLogin: (email: string, password: string) =>
    apiFetch<AuthResponse>(
      "/auth/login/",
      { method: "POST", body: JSON.stringify({ email, password }) },
      false
    ),

  authLogout: async () => {
    const refresh = getRefreshToken();
    if (refresh && getAccessToken()) {
      try {
        await apiFetch("/auth/logout/", { method: "POST", body: JSON.stringify({ refresh }) }, false);
      } catch {
        // ignore network/expired token errors on logout
      }
    }
    clearTokens();
  },

  changePassword: (current_password: string, new_password: string, new_password_confirm: string) =>
    apiFetch<{ detail: string }>("/auth/change-password/", {
      method: "POST",
      body: JSON.stringify({ current_password, new_password, new_password_confirm }),
    }),

  authGoogle: (id_token: string) =>
    apiFetch<AuthResponse>("/auth/google/", {
      method: "POST",
      body: JSON.stringify({ id_token }),
    }),

  authTelegram: (payload: Record<string, unknown> = {}) =>
    apiFetch<AuthResponse>("/auth/telegram/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  completeOnboarding: (university_slug: string, full_name?: string) =>
    apiFetch<{ needs_onboarding: boolean; user: MeUser }>("/auth/onboarding/", {
      method: "POST",
      body: JSON.stringify({ university_slug, full_name }),
    }),

  verifyUniversityEmail: (email: string, code?: string) =>
    apiFetch<{ status: "code_sent" | "verified"; email?: string; dev_code?: string; user?: MeUser }>(
      "/auth/verify-email/",
      {
        method: "POST",
        body: JSON.stringify(code ? { email, code } : { email }),
      }
    ),

  getMe: () => apiFetch<MeUser>("/me/"),
  patchMe: (data: Partial<{ full_name: string; preferred_locale: string; university_slug: string }>) =>
    apiFetch<MeUser>("/me/", { method: "PATCH", body: JSON.stringify(data) }),

  getListings: (params: Record<string, string | undefined> = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== "" && v !== "all") qs.set(k, v);
    });
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    return apiFetch<PaginatedResponse<Listing>>(`/listings/${suffix}`);
  },

  getListing: (id: string) => apiFetch<Listing>(`/listings/${id}/`),

  createListing: (formData: FormData) =>
    apiFetch<Listing>("/listings/", { method: "POST", body: formData }),

  updateListing: (id: string, formData: FormData) =>
    apiFetch<Listing>(`/listings/${id}/`, { method: "PATCH", body: formData }),

  updateListingStatus: (id: string, status: string, sold_to_user_id?: string | null) =>
    apiFetch<Listing>(`/listings/${id}/status/`, {
      method: "POST",
      body: JSON.stringify({ status, sold_to_user_id: sold_to_user_id || null }),
    }),

  getListingBuyers: (id: string) => apiFetch<PublicUser[]>(`/listings/${id}/buyers/`),

  getMyListings: (statusFilter?: string) => {
    const qs = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : "";
    return apiFetch<PaginatedResponse<Listing>>(`/me/listings/${qs}`);
  },

  getRequests: (params: Record<string, string | undefined> = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== "" && v !== "all") qs.set(k, v);
    });
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    return apiFetch<PaginatedResponse<StudentRequest>>(`/requests/${suffix}`);
  },

  createRequest: (data: {
    title: string;
    category_slug: string;
    university_slug: string;
    deal_type: "sell" | "swap";
    budget_kgs: number | null;
    pickup_spot: string;
    description: string;
  }) => apiFetch<StudentRequest>("/requests/", { method: "POST", body: JSON.stringify(data) }),

  getFavorites: () => apiFetch<PaginatedResponse<Listing>>("/favorites/"),
  addFavorite: (listingId: string) =>
    apiFetch<{ is_favorited: boolean }>(`/favorites/${listingId}/`, { method: "POST" }),
  removeFavorite: (listingId: string) =>
    apiFetch<{ is_favorited: boolean }>(`/favorites/${listingId}/`, { method: "DELETE" }),

  getWsTicket: () =>
    apiFetch<{ ticket: string; expires_in: number }>("/chats/ws-ticket/", { method: "POST" }),

  getChats: (role = "all") => apiFetch<Conversation[]>(`/chats/?role=${encodeURIComponent(role)}`),
  startChat: (payload: { listing_id?: string; request_id?: string; initial_message?: string }) =>
    apiFetch<Conversation>("/chats/", { method: "POST", body: JSON.stringify(payload) }),
  getChatMessages: (chatId: string) => apiFetch<ChatMessage[]>(`/chats/${chatId}/messages/`),
  sendChatMessage: (chatId: string, body: string) =>
    apiFetch<ChatMessage>(`/chats/${chatId}/messages/`, {
      method: "POST",
      body: JSON.stringify({ body }),
    }),
  markChatRead: (chatId: string) =>
    apiFetch<{ marked_read: number }>(`/chats/${chatId}/read/`, { method: "POST" }),

  getPendingReviews: () => apiFetch<PendingReview[]>("/me/pending-reviews/"),
  submitReview: (listingId: string, rating: number, comment: string) =>
    apiFetch("/listings/" + listingId + "/reviews/", {
      method: "POST",
      body: JSON.stringify({ rating, comment }),
    }),

  submitReport: (reason: string, target_type = "support", target_id = "") =>
    apiFetch("/reports/", { method: "POST", body: JSON.stringify({ reason, target_type, target_id }) }),
};
