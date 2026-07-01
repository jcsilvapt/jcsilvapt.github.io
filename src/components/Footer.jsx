import { FaFacebook, FaGithub, FaInstagram } from 'react-icons/fa'

export function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="social">
        <a href="https://github.com/jcsilvapt" target="_blank" rel="noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
        <a
          href="https://www.instagram.com/joca_csilva/"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
        <a
          href="https://www.facebook.com/jorge.silva.10690/"
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
        >
          <FaFacebook />
        </a>
        <a
          className="zaask-link"
          target="_blank"
          rel="noreferrer"
          href="https://www.zaask.pt/user/jorgemcs14"
        >
          <img
            src="https://www.zaask.pt/widget?user=643561&widget=pro-findme"
            alt="Zaask profile"
          />
        </a>
      </div>
    </footer>
  )
}
