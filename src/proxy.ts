import { NextResponse, type NextRequest } from "next/server";

/** Keep the Keystatic admin off the public hostname. Allowed on the dedicated
 * cms. subdomain (Traefik basic auth), on Vercel preview URLs, and in dev. */
export function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const allowedHosts = (process.env.KEYSTATIC_ADMIN_HOSTS ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const allowed =
    process.env.NODE_ENV !== "production" ||
    host.startsWith("cms.") ||
    host.endsWith(".vercel.app") ||
    allowedHosts.includes(host);
  if (!allowed) return new NextResponse(null, { status: 404 });
  return NextResponse.next();
}

export const config = {
  matcher: ["/keystatic/:path*", "/api/keystatic/:path*"],
};
