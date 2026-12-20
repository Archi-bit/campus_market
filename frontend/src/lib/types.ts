export type Locale = "en" | "ru";
export type DealType = "sell" | "swap" | "free";
export type Condition = "new" | "like_new" | "great" | "good" | "fair";
export type ListingStatus = "active" | "reserved" | "sold" | "archived";

export interface University {
  id: number;
  slug: string;
  short_name: string;
  name_en: string;
  name_ru: string;
  city_en: string;
  city_ru: string;
  email_domains: string[];
  campus_spots: string[];
  is_default: boolean;
}

export interface Category {
  id: number;
  slug: string;
  name_en: string;
  name_ru: string;
  icon_key: string;
  sort_order: number;
}

export interface MetaPayload {
  universities: University[];
  categories: Category[];
  deal_types: { id: DealType; en: string; ru: string }[];
  conditions: { id: Condition; en: string; ru: string }[];
  book_languages: { id: string; en: string; ru: string }[];
  auth?: { google_client_id: string; telegram_bot_username: string };
  support: { phone: string; tel: string; whatsapp_url: string };
}

export interface PublicUser {
  id: string;
  name: string;
  initials: string;
  avatar_url: string;
  university_slug: string | null;
  university_short: string | null;
  is_verified_student: boolean;
  rating: number;
  reviews_count: number;
}

export interface MeUser {
  id: string;
  username: string;
  email: string;
  full_name: string;
  name: string;
  initials: string;
  role?: "student" | "moderator" | "admin";
  is_staff?: boolean;
  avatar_url: string;
  telegram_username: string;
  university_slug: string | null;
  university_detail: University | null;
  is_verified_student: boolean;
  verified_email: string;
  preferred_locale: Locale;
  needs_onboarding: boolean;
  has_password?: boolean;
  rating: number;
  reviews_count: number;
  stats: {
    active_listings: number;
    sold_listings: number;
    favorites: number;
  };
}

export interface ListingImage {
  id: number;
  url: string;
  sort_order: number;
}

export interface Listing {
  id: string;
  seller: PublicUser;
  category_slug: string;
  university_slug: string;
  university_short: string;
  university_name_en: string;
  university_name_ru: string;
  title: string;
  description: string;
  deal_type: DealType;
  price_kgs: number | null;
  condition: Condition;
  language: string | null;
  pickup_spot: string;
  status: ListingStatus;
  sold_to_user: string | null;
  views_count: number;
  images: ListingImage[];
  cover_image: string;
  is_favorited: boolean;
  can_review: boolean;
  has_reviewed: boolean;
  created_at: string;
  updated_at: string;
  sold_at: string | null;
}

export interface StudentRequest {
  id: string;
  author: PublicUser;
  category_slug: string;
  university_slug: string;
  university_short: string;
  title: string;
  description: string;
  deal_type: "sell" | "swap";
  budget_kgs: number | null;
  pickup_spot: string;
  status: string;
  created_at: string;
}

export interface Conversation {
  id: string;
  peer: PublicUser;
  role: "buying" | "selling";
  unread_count: number;
  listing_summary: {
    id: string;
    title: string;
    deal_type: DealType;
    price_kgs: number | null;
    status: ListingStatus;
    seller_id: string;
    university_short: string;
    cover_image: string;
  } | null;
  request_summary: {
    id: string;
    title: string;
    deal_type: "sell" | "swap";
    budget_kgs: number | null;
    university_short: string;
  } | null;
  last_message_preview: string;
  last_message_at: string;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  conversation?: string;
  sender_id: string;
  body: string;
  attachment_url?: string;
  is_read: boolean;
  created_at: string;
}

export interface PendingReview {
  listing_id: string;
  listing_title: string;
  seller_id: string;
  seller_name: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
