export default function SiteFooter() {
  return (
    <footer className="operator-footer">
      <div className="operator-container operator-footer__inner">
        <p className="operator-footer__brand">
          © {new Date().getFullYear()} Operator.ink
        </p>
        <nav className="operator-footer__nav" aria-label="Footer navigation">
          <a href="/#work">Work</a>
          <a href="/#capabilities">Services</a>
          <a href="/#about">Profile</a>
          <a href="/Accessibility">Accessibility</a>
          <a href="/Portal">Client sign in</a>
          <a href="https://www.linkedin.com/in/francisco-albavc/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:orders@operator.ink">orders@operator.ink</a>
        </nav>
        <p className="operator-footer__disclosure">
          Client application infrastructure is powered in part by Base44.
        </p>
      </div>
    </footer>
  );
}
