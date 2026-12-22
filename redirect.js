// These pages moved to grindset.now. Keep the query and the fragment, because
// email confirmation and password reset links carry their result there.
const target = document.querySelector('link[rel="canonical"]').href;
location.replace(target + location.search + location.hash);
