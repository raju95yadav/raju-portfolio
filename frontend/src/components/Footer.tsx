interface FooterProps {
  email: string;
  resumePath: string;
}

export function Footer({ email, resumePath }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__title">
            Shivam Kumar <span>/</span> Software Engineer
          </p>
          <p className="site-footer__credit">Designed and built with care.</p>
          <p className="site-footer__copy">
            © {new Date().getFullYear()} Shivam Kumar. All rights reserved.
          </p>
        </div>
        <ul className="site-footer__links">
          <li>
            <a href="https://github.com/shivamkumar1104" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/shivam-kumar-563680292"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${email}`}>Email</a>
          </li>
          <li>
            <a href={resumePath} target="_blank" rel="noreferrer">
              Resume
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
