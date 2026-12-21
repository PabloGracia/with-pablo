/**
 * The path visitors see for a page: `/about`, never the `/about.html` that
 * `build.format: "file"` puts in `Astro.url` during a build.
 */
export function publicPath(url: URL): string {
  return url.pathname.replace(/(\/index)?\.html$/, "") || "/";
}
