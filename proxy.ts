import { linkHeader, prefersMarkdown } from "@/lib/links";
import { resolveRedirect } from "@/lib/redirects";
import { siteConfig } from "@/lib/site";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function requestHost(request: NextRequest) {
  return request.headers.get("host")?.split(":")[0]?.toLowerCase() ?? "";
}

/** يوجّه www ↔ النطاق الرسمي في SITE_URL حتى لا يختلف الـ canonical عن عنوان الزيارة. */
function hostRedirect(request: NextRequest) {
  const preferred = new URL(siteConfig.url);
  const host = requestHost(request);
  if (!host || host === "localhost" || host.endsWith(".localhost")) return null;

  const want = preferred.hostname.toLowerCase();
  if (host === want) return null;

  if (host === `www.${want}` || want === `www.${host}`) {
    const url = request.nextUrl.clone();
    url.hostname = want;
    url.protocol = preferred.protocol;
    url.port = "";
    return NextResponse.redirect(url, 308);
  }
  return null;
}

/** يزيل الشرطة الختامية حتى يتطابق المسار مع الـ canonical (/services لا /services/). */
function trailingSlashRedirect(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/" || !pathname.endsWith("/")) return null;
  const url = request.nextUrl.clone();
  url.pathname = pathname.replace(/\/+$/, "") || "/";
  return NextResponse.redirect(url, 308);
}

export async function proxy(request: NextRequest) {
  const host = hostRedirect(request);
  if (host) return host;

  const slash = trailingSlashRedirect(request);
  if (slash) return slash;

  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/";

  if (pathname !== "/") {
    const target = await resolveRedirect(pathname);
    if (target && target !== pathname) {
      // الوجهة تُبنى على النطاق الرسمي لا على Host الطلب (قد يكون www قبل التحويل).
      return NextResponse.redirect(new URL(target, siteConfig.url), 308);
    }
  }

  if (pathname !== "/") return NextResponse.next();

  // من يطلب Markdown يحصل على نسخة /index.md من نفس العنوان.
  const response = prefersMarkdown(request.headers.get("accept") ?? "")
    ? NextResponse.rewrite(new URL("/index.md", request.url))
    : NextResponse.next();

  response.headers.set("Link", linkHeader());
  const vary = response.headers.get("Vary");
  if (!vary) response.headers.set("Vary", "Accept");
  else if (!vary.toLowerCase().includes("accept")) {
    response.headers.set("Vary", `${vary}, Accept`);
  }
  return response;
}

export const config = {
  matcher: [
    /*
     * كل صفحات الموقع العامة (بما فيها about/contact/terms)،
     * مع استثناء أصول Next والملفات الثابتة.
     */
    "/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|.*\\..*).*)",
  ],
};
