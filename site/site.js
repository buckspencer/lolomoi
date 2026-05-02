// site/site.js — shared chrome injector for all marketing pages
// Vanilla JS, no framework — keeps pages light and SEO-friendly.

(function() {
  const path = window.location.pathname;
  const isActive = (href) => {
    const cleanPath = path.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
    const cleanHref = href.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
    if (cleanHref === '/' && (cleanPath === '/' || cleanPath === '')) return true;
    if (cleanHref !== '/' && cleanPath.startsWith(cleanHref)) return true;
    return false;
  };

  const link = (href, label) => {
    const cls = isActive(href) ? 'active' : '';
    return `<a href="${href}" class="${cls}">${label}</a>`;
  };

  // Use .html extensions for local dev; Vercel cleanUrls strips them in production
  const headerHTML = `
    <header class="playbill-header">
      <div class="playbill-header-inner">
        <a href="index.html" class="brand" aria-label="lolomoi">
          <span class="brand-mark"><span class="dot"></span></span>
          <span>lolomoi</span>
        </a>
        <nav class="playbill-nav">
          ${link('cast.html', 'The Cast')}
          ${link('about.html', 'About')}
        </nav>
        <a href="play.html" class="playbill-cta">Play ▸</a>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer class="playbill-footer">
      <div class="playbill-footer-inner">
        <div class="footer-col">
          <div class="footer-mark">lolomoi</div>
          <div class="footer-tagline">A bubble-bound reverie staged in three acts &amp; nine rooms.</div>
        </div>
        <div class="footer-col">
          <h4>The Programme</h4>
          <ul>
            <li><a href="index.html">The Marquee</a></li>
            <li><a href="play.html">Step Inside</a></li>
            <li><a href="cast.html">The Cast</a></li>
            <li><a href="about.html">The Story</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Backstage</h4>
          <ul>
            <li><a href="https://github.com" target="_blank" rel="noopener">Source</a></li>
            <li><a href="mailto:hello@lolomoi.com">Correspondence</a></li>
            <li><a href="about.html#credits">Credits</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} lolomoi · A Picture in Bubbles</span>
        <span class="footer-powered">Powered by <a href="https://phronemalabs.com" target="_blank" rel="noopener">Phronema Labs</a></span>
      </div>
    </footer>
  `;

  // Inject on DOMContentLoaded
  const inject = () => {
    const headerSlot = document.querySelector('[data-slot="header"]');
    const footerSlot = document.querySelector('[data-slot="footer"]');
    if (headerSlot) headerSlot.outerHTML = headerHTML;
    if (footerSlot) footerSlot.outerHTML = footerHTML;
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
