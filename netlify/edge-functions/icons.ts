export default async (
  request: Request,
  context: { next: () => Promise<Response>; rewrite: (path: string) => Promise<Response> },
) => {
  // Google (search favicon crawler, Googlebot) gets the default logo; everyone else gets the seasonal one.
  const ua = request.headers.get("user-agent") ?? "";
  if (/google/i.test(ua)) {
    const name = new URL(request.url).pathname.split("/").pop();
    return context.rewrite(`/default-icons/${name}`);
  }
  return context.next();
};

export const config = {
  path: ["/favicon.ico", "/favicon-48x48.png", "/icon-192.png", "/apple-touch-icon.png"],
};
