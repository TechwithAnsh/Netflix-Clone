import './Footer.css';

/**
 * Footer — simple site footer with links and copyright.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__links">
          <a href="#faq">FAQ</a>
          <a href="#help">Help Center</a>
          <a href="#terms">Terms of Use</a>
          <a href="#privacy">Privacy</a>
          <a href="#contact">Contact Us</a>
        </div>
        <p className="footer__copy">
          © {new Date().getFullYear()} Netflix Clone — Capstone Project. Built with React.
        </p>
      </div>
    </footer>
  );
}
