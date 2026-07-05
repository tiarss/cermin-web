import { NextResponse, type NextRequest } from "next/server";

const AUTH_COOKIE_KEY = "auth_token";
const CONFIGURED_COOKIE_DOMAIN =
  process.env.AUTH_COOKIE_DOMAIN ?? process.env.NEXT_PUBLIC_AUTH_COOKIE_DOMAIN;

function getCookieDomain(hostname: string) {
  if (CONFIGURED_COOKIE_DOMAIN) {
    return CONFIGURED_COOKIE_DOMAIN;
  }

  if (hostname === "tiarlab.com" || hostname.endsWith(".tiarlab.com")) {
    return ".tiarlab.com";
  }

  return undefined;
}

function expireAuthCookie(response: NextResponse, domain?: string) {
  const cookieParts = [
    `${AUTH_COOKIE_KEY}=`,
    "Path=/",
    "Expires=Thu, 01 Jan 1970 00:00:00 GMT",
    "Max-Age=0",
    "HttpOnly",
    "SameSite=Lax",
  ];

  if (domain) {
    cookieParts.push(`Domain=${domain}`, "Secure");
  }

  response.headers.append("Set-Cookie", cookieParts.join("; "));
}

export async function POST(request: NextRequest) {
  const response = NextResponse.json({ ok: true });
  const cookieDomain = getCookieDomain(request.nextUrl.hostname);

  expireAuthCookie(response);

  if (cookieDomain) {
    expireAuthCookie(response, cookieDomain);
  }

  return response;
}
