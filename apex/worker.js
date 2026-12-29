// Redirects only: http:// on any host to https://, and treasurehunt.pt to www.treasurehunt.pt.
// A separate Worker because the sites' cache answers before their code runs, and it looks at neither the scheme nor the host.
export default {
  fetch(req) {
    const url = new URL(req.url)
    url.protocol = "https:"
    if (url.hostname === "treasurehunt.pt") url.hostname = "www.treasurehunt.pt"
    return Response.redirect(url.href, 308)
  },
}
