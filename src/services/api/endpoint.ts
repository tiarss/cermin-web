export const API_ENDPOINT = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    google: "/auth/google",
    googleCallback: "/auth/google/callback",
    apple: "/auth/apple",
    appleCallback: "/auth/apple/callback",
  },
  journals: {
    list: "/journals",
    detail: "/journals/:id",
  },
  users: {
    me: "/users/me",
    profile: "/users/me/profile",
  },
} as const;

export function buildEndpoint(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>,
) {
  if (!params) {
    return endpoint;
  }

  return Object.entries(params).reduce((path, [key, value]) => {
    if (value === undefined) {
      return path;
    }

    return path.replace(`:${key}`, encodeURIComponent(String(value)));
  }, endpoint);
}
