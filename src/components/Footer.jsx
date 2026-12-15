import { site } from '../content';

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__name">{site.name}</span>
      <span className="footer__note">{site.footer}</span>
    </footer>
  );
}
