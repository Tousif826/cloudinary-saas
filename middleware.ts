import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

const isPublicRoute = createRouteMatcher([
    "/sign-in",
    "/sign-up",
    "/",
    "/home",
    "/video-upload",
    "/social-share",
    "/videos"
])
const isPublicApiRoute = createRouteMatcher([
    "/api/videos",
      "/api/image-upload",
        "/api/video-upload",
])


export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth()
  const pathname = new URL(req.url).pathname
  const isApiRequest = pathname.startsWith("/api")

  // Logged-in users should not access auth pages
  if (userId && (pathname === "/sign-in" || pathname === "/sign-up")) {
    return NextResponse.redirect(new URL("/home", req.url))
  }

  // Protect APIs
  if (isApiRequest && !userId && !isPublicApiRoute(req)) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    )
  }

  // Protect pages
  if (!userId && !isPublicRoute(req) && !isApiRequest) {
    return NextResponse.redirect(new URL("/sign-in", req.url))
  }

  return NextResponse.next()
})



export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};