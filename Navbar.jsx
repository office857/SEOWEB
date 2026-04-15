/* ============================================================
   CSS Variables — edit these to restyle the whole site
   ============================================================ */
:root {
  --bg: #faf9f6;
  --bg2: #f0ede6;
  --surface: #ffffff;
  --border: #e2ddd4;
  --text: #1a1714;
  --text-muted: #6b6560;
  --accent: #c0392b;
  --accent-hover: #96281b;
  --radius: 6px;
  --shadow: 0 2px 12px rgba(0,0,0,.07);
  --shadow-lg: 0 8px 32px rgba(0,0,0,.10);
  --font-display: 'DM Serif Display', Georgia, serif;
  --font-body: 'DM Sans', system-ui, sans-serif;
  --max-w: 1140px;
  --narrow: 720px;
  --nav-h: 64px;
}

/* ============================================================
   Reset & Base
   ============================================================ */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; font-size: 16px; }

body {
  font-family: var(--font-body);
  background: var(--bg);
  color: var(--text);
  line-height: 1.7;
  direction: rtl;
  -webkit-font-smoothing: antialiased;
}

img { max-width: 100%; height: auto; display: block; }
a { color: var(--accent); text-decoration: none; }
a:hover { text-decoration: underline; }

/* ============================================================
   Typography
   ============================================================ */
h1, h2, h3, h4 {
  font-family: var(--font-display);
  line-height: 1.25;
  color: var(--text);
}
h1 { font-size: clamp(2rem, 5vw, 3.5rem); }
h2 { font-size: clamp(1.5rem, 3vw, 2.25rem); }
h3 { font-size: 1.35rem; }
p { margin-bottom: 1rem; }
p:last-child { margin-bottom: 0; }

/* ============================================================
   Layout helpers
   ============================================================ */
.site-wrapper { min-height: 100vh; display: flex; flex-direction: column; }
.main-content { flex: 1; padding-top: var(--nav-h); }

.container {
  width: 100%;
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 0 1.5rem;
}
.container-narrow { max-width: var(--narrow); }

.section { padding: 4rem 0; }

/* ============================================================
   Buttons
   ============================================================ */
.btn {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  padding: .7rem 1.6rem;
  border-radius: var(--radius);
  font-family: var(--font-body);
  font-size: .95rem;
  font-weight: 500;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all .2s;
  text-decoration: none;
}
.btn-primary {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}
.btn-primary:hover {
  background: var(--accent-hover);
  border-color: var(--accent-hover);
  text-decoration: none;
}
.btn-ghost {
  background: transparent;
  color: var(--text);
  border-color: var(--border);
}
.btn-ghost:hover {
  border-color: var(--text);
  text-decoration: none;
}

/* ============================================================
   Navbar
   ============================================================ */
.navbar {
  position: fixed;
  top: 0; right: 0; left: 0;
  height: var(--nav-h);
  z-index: 100;
  background: rgba(250,249,246,.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid transparent;
  transition: border-color .2s, box-shadow .2s;
}
.navbar.scrolled {
  border-bottom-color: var(--border);
  box-shadow: 0 1px 8px rgba(0,0,0,.05);
}
.navbar-inner {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 0 1.5rem;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.logo {
  font-family: var(--font-display);
  font-size: 1.3rem;
  color: var(--text);
  text-decoration: none;
}
.logo:hover { text-decoration: none; }

.nav-links {
  display: flex;
  gap: 2rem;
  align-items: center;
}
.nav-links a {
  color: var(--text-muted);
  font-size: .95rem;
  font-weight: 400;
  transition: color .15s;
  text-decoration: none;
}
.nav-links a:hover,
.nav-links a.active { color: var(--text); }
.nav-links a.active { font-weight: 500; }

.menu-btn {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: .4rem;
}
.menu-btn span {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--text);
  border-radius: 2px;
}

@media (max-width: 640px) {
  .menu-btn { display: flex; }
  .nav-links {
    display: none;
    position: absolute;
    top: var(--nav-h);
    right: 0; left: 0;
    background: var(--bg);
    flex-direction: column;
    gap: 0;
    border-bottom: 1px solid var(--border);
    padding: 1rem 0;
  }
  .nav-links.open { display: flex; }
  .nav-links a { padding: .75rem 1.5rem; width: 100%; }
}

/* ============================================================
   Hero
   ============================================================ */
.hero {
  padding: 6rem 0 5rem;
  background: var(--bg);
  position: relative;
  overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute;
  top: -80px; left: -100px;
  width: 500px; height: 500px;
  background: radial-gradient(circle, rgba(192,57,43,.08) 0%, transparent 70%);
  pointer-events: none;
}
.hero-title {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  max-width: 800px;
  margin-bottom: 1.25rem;
}
.hero-sub {
  font-size: 1.2rem;
  color: var(--text-muted);
  max-width: 560px;
  margin-bottom: 2.5rem;
}
.hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; }

/* ============================================================
   Page header
   ============================================================ */
.page-header {
  padding: 4rem 0 2rem;
  border-bottom: 1px solid var(--border);
  margin-bottom: 0;
}
.page-header h1 { margin-bottom: .5rem; }
.page-header p { color: var(--text-muted); font-size: 1.1rem; }

/* ============================================================
   Section header
   ============================================================ */
.section-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 2.5rem;
}
.see-all {
  font-size: .9rem;
  color: var(--accent);
  white-space: nowrap;
}

/* ============================================================
   Posts grid
   ============================================================ */
.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.post-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  transition: box-shadow .2s, transform .2s;
}
.post-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-3px);
}
.post-card-img img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
.post-card-body { padding: 1.5rem; }
.post-category {
  display: inline-block;
  font-size: .8rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: .05em;
  color: var(--accent);
  margin-bottom: .5rem;
}
.post-card-title {
  font-size: 1.2rem;
  margin-bottom: .6rem;
}
.post-card-title a { color: var(--text); text-decoration: none; }
.post-card-title a:hover { color: var(--accent); }
.post-card-excerpt {
  color: var(--text-muted);
  font-size: .95rem;
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.post-card-meta {
  font-size: .85rem;
  color: var(--text-muted);
  margin-bottom: .75rem;
}
.read-more {
  font-size: .9rem;
  font-weight: 500;
  color: var(--accent);
}

/* ============================================================
   Filter bar
   ============================================================ */
.filter-bar {
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--border);
  background: var(--bg2);
}
.filter-bar .container { display: flex; gap: .75rem; flex-wrap: wrap; }
.filter-btn {
  padding: .4rem 1rem;
  border-radius: 999px;
  border: 1.5px solid var(--border);
  background: var(--surface);
  font-family: var(--font-body);
  font-size: .875rem;
  cursor: pointer;
  transition: all .15s;
  color: var(--text-muted);
}
.filter-btn:hover,
.filter-btn.active {
  background: var(--text);
  color: #fff;
  border-color: var(--text);
}

/* ============================================================
   Blog post page
   ============================================================ */
.post-page { padding: 3rem 0 5rem; }
.post-header { margin-bottom: 2.5rem; }
.post-meta-top {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: .875rem;
  color: var(--text-muted);
  margin-bottom: 1rem;
}
.post-meta-top a { color: var(--accent); font-weight: 500; }
.post-title { margin-bottom: 1rem; }
.post-lead {
  font-size: 1.2rem;
  color: var(--text-muted);
  margin-bottom: .75rem;
}
.post-author { font-size: .9rem; color: var(--text-muted); }

.post-hero-img {
  margin-bottom: 2.5rem;
  border-radius: var(--radius);
  overflow: hidden;
}
.post-hero-img img { width: 100%; max-height: 480px; object-fit: cover; }

/* Post content typography */
.post-content {
  font-size: 1.05rem;
  line-height: 1.85;
}
.post-content h1, .post-content h2, .post-content h3 {
  margin: 2rem 0 .75rem;
}
.post-content p { margin-bottom: 1.25rem; }
.post-content ul, .post-content ol {
  padding-right: 1.5rem;
  margin-bottom: 1.25rem;
}
.post-content li { margin-bottom: .4rem; }
.post-content blockquote {
  border-right: 3px solid var(--accent);
  padding-right: 1.25rem;
  color: var(--text-muted);
  font-style: italic;
  margin: 1.5rem 0;
}
.post-content pre {
  background: #1a1714;
  color: #f0ede6;
  border-radius: var(--radius);
  padding: 1.25rem;
  overflow-x: auto;
  margin: 1.5rem 0;
  font-size: .9rem;
  line-height: 1.6;
}
.post-content code {
  font-family: 'Courier New', monospace;
  font-size: .9em;
  background: var(--bg2);
  padding: .15em .4em;
  border-radius: 3px;
}
.post-content pre code { background: none; padding: 0; }
.post-content img { border-radius: var(--radius); margin: 1.5rem 0; }
.post-content hr { border: none; border-top: 1px solid var(--border); margin: 2rem 0; }
.post-content a { color: var(--accent); }

.post-tags { display: flex; gap: .6rem; flex-wrap: wrap; margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid var(--border); }
.tag {
  font-size: .8rem;
  background: var(--bg2);
  border: 1px solid var(--border);
  padding: .25rem .7rem;
  border-radius: 999px;
  color: var(--text-muted);
}

.post-nav {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 2.5rem 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  margin: 3rem 0;
}
.post-nav-link {
  display: flex;
  flex-direction: column;
  gap: .25rem;
  max-width: 45%;
  color: var(--text);
  text-decoration: none;
}
.post-nav-link span { font-size: .8rem; color: var(--text-muted); }
.post-nav-link strong { font-size: .95rem; }
.post-nav-link:hover strong { color: var(--accent); }
.post-nav-link.next { text-align: left; margin-right: auto; }

.back-btn { margin-top: 1rem; }

/* ============================================================
   About
   ============================================================ */
.about-layout {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 4rem;
  align-items: start;
}
.about-img img {
  border-radius: var(--radius);
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}
.about-headline { margin-bottom: .5rem; }
.about-sub { font-size: 1.1rem; color: var(--text-muted); margin-bottom: 1.5rem; }
.skills { display: flex; gap: .6rem; flex-wrap: wrap; margin: 1.5rem 0; }
.skill-badge {
  background: var(--bg2);
  border: 1px solid var(--border);
  padding: .3rem .9rem;
  border-radius: 999px;
  font-size: .875rem;
}

@media (max-width: 768px) {
  .about-layout { grid-template-columns: 1fr; gap: 2rem; }
  .about-img img { max-width: 240px; }
}

/* ============================================================
   Contact
   ============================================================ */
.contact-sub { font-size: 1.05rem; color: var(--text-muted); margin-bottom: 2.5rem; }
.contact-form { display: flex; flex-direction: column; gap: 1.25rem; }
.form-group { display: flex; flex-direction: column; gap: .5rem; }
.form-group label { font-weight: 500; font-size: .9rem; }
.form-group input,
.form-group textarea {
  padding: .75rem 1rem;
  border: 1.5px solid var(--border);
  border-radius: var(--radius);
  font-family: var(--font-body);
  font-size: 1rem;
  background: var(--surface);
  color: var(--text);
  transition: border-color .15s;
  direction: rtl;
}
.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--accent);
}
.form-error { color: var(--accent); font-size: .9rem; }
.form-success {
  text-align: center;
  padding: 3rem;
  background: var(--bg2);
  border-radius: var(--radius);
  border: 1px solid var(--border);
}
.success-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px; height: 56px;
  border-radius: 50%;
  background: #27ae60;
  color: #fff;
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

/* ============================================================
   Sitemap
   ============================================================ */
.sitemap-section { margin-bottom: 3rem; }
.sitemap-section h2 { margin-bottom: 1.25rem; }
.sitemap-list { list-style: none; display: flex; flex-direction: column; gap: .6rem; }
.sitemap-list li { display: flex; align-items: center; gap: .75rem; }
.sitemap-list a {
  color: var(--text);
  transition: color .15s;
}
.sitemap-list a:hover { color: var(--accent); }
.sitemap-meta { font-size: .8rem; color: var(--text-muted); }

/* ============================================================
   404
   ============================================================ */
.not-found {
  text-align: center;
  padding: 8rem 0;
}
.not-found h1 {
  font-size: 8rem;
  opacity: .12;
  line-height: 1;
  margin-bottom: 1rem;
}
.not-found p { font-size: 1.25rem; color: var(--text-muted); margin-bottom: 2rem; }

/* ============================================================
   Empty state
   ============================================================ */
.empty-state { text-align: center; padding: 3rem; color: var(--text-muted); }

/* ============================================================
   Footer
   ============================================================ */
.footer {
  background: var(--text);
  color: rgba(255,255,255,.7);
  margin-top: auto;
}
.footer-inner {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 3.5rem 1.5rem;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 3rem;
}
.footer-brand .logo { color: #fff; font-size: 1.4rem; margin-bottom: .75rem; }
.footer-brand p { font-size: .9rem; max-width: 300px; }
.footer-nav, .footer-social {
  display: flex;
  flex-direction: column;
  gap: .6rem;
}
.footer-nav a, .footer-social a {
  color: rgba(255,255,255,.6);
  font-size: .9rem;
  text-decoration: none;
  transition: color .15s;
}
.footer-nav a:hover, .footer-social a:hover { color: #fff; }
.footer-bottom {
  border-top: 1px solid rgba(255,255,255,.1);
  text-align: center;
  padding: 1.25rem;
  font-size: .8rem;
  color: rgba(255,255,255,.4);
}

@media (max-width: 768px) {
  .footer-inner { grid-template-columns: 1fr 1fr; }
  .footer-brand { grid-column: 1 / -1; }
}
@media (max-width: 480px) {
  .footer-inner { grid-template-columns: 1fr; }
}
