import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Lista javnih ruta koje ne zahtijevaju autentifikaciju
const publicRoutes = ["/login", "/"];

// Middleware funkcija
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Provjeri da li je ruta javna
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  // Provjeri da li postoji sesija u cookies/localStorage
  // NAPOMENA: localStorage nije dostupan u middleware-u na serveru,
  // pa ćemo koristiti cookies za zaštitu ruta
  const sessionCookie = request.cookies.get("mekteb_auth_session");

  // Ako nema sesije, redirectuj na login
  if (!sessionCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Provjeri da li korisnik ima pristup datoj ruti na osnovu uloge
  try {
    const session = JSON.parse(sessionCookie.value);
    const role = session.role;

    // Provjeri pristup na osnovu rute
    if (pathname.startsWith("/admin") && role !== "admin") {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    if (pathname.startsWith("/mualim") && role !== "mualim") {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    if (pathname.startsWith("/roditelj") && role !== "parent") {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    if (pathname.startsWith("/dijete") && role !== "student") {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // Ako sve provjere prođu, dozvoli pristup
    return NextResponse.next();
  } catch (error) {
    // Ako postoji greška u parsiranju sesije, redirectuj na login
    console.error("Middleware error:", error);
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

// Konfiguracija: definiši koje rute middleware treba da prati
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
