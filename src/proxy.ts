import { NextResponse, type NextRequest } from "next/server";

const locales = ["en", "bn"];

function preferredLocale(request: NextRequest) {
  const cookie = request.cookies.get("NEXT_LOCALE")?.value;
  if (cookie && locales.includes(cookie)) return cookie;
  const accept = request.headers.get("accept-language") ?? "";
  return /^bn\b|,\s*bn\b/i.test(accept) ? "bn" : "en";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  request.nextUrl.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (images, icons, robots.txt…)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
