// treasurehunt.pt -> www.treasurehunt.pt. A separate Worker because the site's cache does not look at the host.
export default {
  fetch(req) {
    const url = new URL(req.url)
    url.protocol = "https:"
    url.hostname = "www.treasurehunt.pt"
    return Response.redirect(url.href, 308)
  },
}
