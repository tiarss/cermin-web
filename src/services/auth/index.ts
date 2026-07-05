export {
  login,
  register,
  startOAuth,
} from "./auth.service";
export { getOAuthStartUrl } from "./oauth";
export {
  useLoginMutation,
  useRegisterMutation,
  useStartOAuthMutation,
} from "./auth.query";
export type {
  AuthProvider,
  AuthResponse,
  AuthUser,
  LoginRequest,
  RegisterRequest,
} from "./type";
