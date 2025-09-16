// middleware.js
import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

const protectedRoutes = [
  "/dashboard",
  "/settings",
  "/email-verification",
  "/profile-setup",
  "/admin" // add more routes as needed
];

export default async function middleware(req) {
  const session = await auth()
  const country = req.geo?.country || "US";
  const { pathname } = req.nextUrl
  const {  geo } = req

  console.log("country", geo)


  const isProtected = protectedRoutes.some(route => pathname.startsWith(route));

  // If user is NOT logged in → protect dashboard, settings, etc.
  if (!session && isProtected) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  // If user IS logged in → prevent access to signin/signup
  if (session && (
    pathname.startsWith("/signin") ||
    pathname.startsWith("/signup")
  )) {
    return NextResponse.redirect(new URL("/dashboard", req.url))
  }
  return NextResponse.next()
}

// Apply middleware only on specific paths
export const config = {
  matcher: [
  "/dashboard",
  "/settings",
  "/email-verification",
  "/profile-setup",
  "/signin",
  "/admin" // add more routes as needed
],
}
