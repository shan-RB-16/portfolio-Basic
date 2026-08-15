export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <span>© {year} Darshan RB — MERN Stack Developer</span>
        <a href="#top" className="footer__back-top" aria-label="Back to top">↑</a>
        <span>Built with React · Express · MongoDB</span>
      </div>
    </footer>
  );
}
