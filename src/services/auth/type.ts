export type AuthProvider = "apple" | "google";

export type AuthUser = {
  id: number;
  name: string;
  nickname: string | null;
  email: string;
  auth_provider: string;
  is_admin: boolean;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type UpdateProfileRequest = {
  nickname: string;
};
