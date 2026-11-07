import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer shell">
      <div className="footer-top">
        <Link href="/" className="footer-name">
          Talha Durrani<span>Full Stack Engineer / Web & mobile</span>
        </Link>

        <div className="footer-social">
          <span aria-disabled="true" title="Destination not configured">
            LinkedIn ↗ <small>Coming soon</small>
          </span>

          <span aria-disabled="true" title="Destination not configured">
            GitHub ↗ <small>Coming soon</small>
          </span>

          <a href="https://wa.me/923074278786" target="_blank" rel="noreferrer">
            WhatsApp ↗
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Talha Durrani</span>

        <span>Islamabad, Pakistan · UTC+5</span>

        <span>Thoughtfully designed. Precisely engineered.</span>
      </div>
    </footer>
  );
}
