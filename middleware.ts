import { auth } from "./auth";
import {
  authRoutes,
  protectedRoutes,
  apiAuthPrefix,
  DEFAULT_LOGIN_REDIRECT,
} from "@/routes";

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;

  // checking route types
  const isAPIAuthRoute = nextUrl.pathname.startsWith(apiAuthPrefix);
  const isProtectedRoute = protectedRoutes.includes(nextUrl.pathname);
  const isAuthRoute = authRoutes.includes(nextUrl.pathname);

  // Redirect Logic
  if (isAPIAuthRoute) return null;
  if (isAuthRoute && isLoggedIn) {
    return Response.redirect(new URL(DEFAULT_LOGIN_REDIRECT, nextUrl.origin));
  }
  if (isProtectedRoute && !isLoggedIn) {
    return Response.redirect(new URL(authRoutes[0], nextUrl.origin));
  }
  return null;
});

export const config = {
  matcher: ["/((?!api/auth|_next/static|favicon.ico).*)"],
};
