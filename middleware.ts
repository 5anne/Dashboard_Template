import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function isTokenExpired(token: string) {
  try {
    const payloadBase64 = token.split(".")[1];
    const payload = JSON.parse(
      Buffer.from(payloadBase64, "base64").toString("utf-8")
    );

    const currentTime = Math.floor(Date.now() / 1000); // seconds
    return payload.exp < currentTime;
  } catch (error) {
    return true; // treat invalid token as expired
  }
}

export function middleware(req: NextRequest) {
  // const role = req.cookies.get("role")?.value;
  const token = req.cookies.get("token")?.value;
  const { pathname } = req.nextUrl;

  if (!token || isTokenExpired(token)) {
    // const destination = `/login?redirect=${encodeURIComponent(pathname)}`;

    // const response = NextResponse.redirect(new URL(destination, req.url));

    // Optional: clear token cookie
    // response.cookies.delete("token");

    // return response;
  }

  // const roleMap = {
  //   Leader: "/leader",
  //   Warden: "/warden",
  //   Admin: "/admin",
  // };

  // for (const [r, basePath] of Object.entries(roleMap)) {
  //   if (pathname.startsWith(basePath) && role !== r) {
  //     const redirectTo = "/";
  //     return NextResponse.redirect(new URL(redirectTo, req.url));
  //   }
  // }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/application",
    "/application/:id/application-summary",
    "/change-information",
    "/change-information/privacy-policy",
    "/change-information/security-awareness",
    "/change-information/terms-and-conditions",
    "/message",
    "/settings",
  ],
};