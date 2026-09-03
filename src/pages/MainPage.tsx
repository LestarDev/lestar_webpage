import { FaShieldAlt, FaGlobe, FaSearch, FaCogs, FaUser, FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa'
import logo from "./../assets/Lestar IT - logo (1).png"
import MyNav from '../components/MyNav'
import { useRef } from 'react'

const MainPage = () => {

  const name_surnameREF = useRef<HTMLInputElement>(null);
  const emailREF = useRef<HTMLInputElement>(null);
  const textREF = useRef<HTMLTextAreaElement>(null);

  const formSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(!name_surnameREF.current || !emailREF.current || !textREF.current) return;
    const formData = {
      name_surname: name_surnameREF.current.value,
      email: emailREF.current.value,
      text: textREF.current.value
    }
    try {
      fetch('/api/form', {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      }).then(y=>y.json()).then(res=>{
        console.log(res);
      })
    } catch (error) {
      
    }
  }

  return (
    <div className='page'>

        <MyNav />

      <section className="services-section" id="services">
        <div className="services-grid">
          <div className="service-card">
            <div className="icon-wrapper"><FaShieldAlt /></div>
            <h3>Cyberbezpieczeństwo</h3>
            <p>Audyty, ochrona infrastruktury, zarządzanie ryzykiem – zabezpieczamy Twój biznes.</p>
            <a href="/kup/cyberbezpieczeństwo" className="service-link">Dowiedz się więcej →</a>
          </div>
          <div className="service-card">
            <div className="icon-wrapper"><FaGlobe /></div>
            <h3>Tworzenie stron internetowych</h3>
            <p>Nowoczesne, szybkie i responsywne strony WWW dopasowane do Twoich potrzeb.</p>
            <a href="/kup/strona-internetowa" className="service-link">Dowiedz się więcej →</a>
          </div>
          <div className="service-card">
            <div className="icon-wrapper"><FaSearch /></div>
            <h3>Pentesting</h3>
            <p>Symulacja ataków, testy penetracyjne i wykrywanie luk w systemach.</p>
            <a href="/kup/testy-penetracyjne" className="service-link">Dowiedz się więcej →</a>
          </div>
          <div className="service-card">
            <div className="icon-wrapper"><FaCogs /></div>
            <h3>Usługi Dedykowane</h3>
            <p>Indywidualne rozwiązania IT – od doradztwa po wdrożenia szyte na miarę.</p>
            <a href="/#contact" className="service-link">Dowiedz się więcej →</a>
          </div>
        </div>
      </section>

      <section className="about-section" id="me">
        <div className="about-content">
          <div className="about-avatar">
            <FaUser />
          </div>
          <div className="about-text">
            <h2>O mnie</h2>
            <p>
              Jestem założycielem Lestar IT – z pasją do cyberbezpieczeństwa i nowoczesnych technologii.
              Od ponad 2 lat pomagam firmom budować bezpieczne i wydajne systemy.
              Specjalizuję się w pentestach, optymalizacji oraz tworzeniu responsywnych aplikacji webowych.
              Wierzę, że dobre rozwiązania IT to połączenie wiedzy, rzetelności i indywidualnego podejścia.
            </p>
          </div>
        </div>
      </section>

      <section className="pricing-section" id="prices">
        <h2>Cennik</h2>
        <div className="pricing-grid">
          <div className="pricing-card">
            <h3>Audyt bezpieczeństwa</h3>
            <div className="price">od 1500 zł</div>
            <ul>
              <li>Skany podatności</li>
              <li>Raport z rekomendacjami</li>
              <li>Konsultacja po audycie</li>
            </ul>
            <a href="#contact" className="pricing-btn">Zamów</a>
          </div>
          <div className="pricing-card">
            <h3>Strona internetowa</h3>
            <div className="price">od 2000 zł</div>
            <ul>
              <li>Projekt graficzny</li>
              <li>Pełny Admin Panel</li>
              <li>Zaawansowane SEO</li>
            </ul>
            <a href="#contact" className="pricing-btn">Zamów</a>
          </div>
          <div className="pricing-card">
            <h3>Pentest</h3>
            <div className="price">od 1800 zł</div>
            <ul>
              <li>Testy penetracyjne</li>
              <li>Wykrycie luk</li>
              <li>Raport techniczny</li>
            </ul>
            <a href="#contact" className="pricing-btn">Zamów</a>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <h2>Kontakt</h2>
        <div className="contact-wrapper">
          <div className="contact-info">
            <p><a href="mailto:kontakt@lestar-it.pl"><FaEnvelope /> kontakt@lestar-it.pl</a></p>
            <p><FaPhone /> +48 533 824 455</p>
            <div className="social-links">
              <a href="#"><FaGithub /></a>
              <a href="#"><FaLinkedin /></a>
              <a href="#"><FaFacebook /></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={e=>formSubmit(e)}>
            <input ref={name_surnameREF} name='name_surname' type="text" placeholder="Imię i nazwisko" required />
            <input ref={emailREF} name='email' type="email" placeholder="Adres e-mail" required />
            <textarea ref={textREF} name='data' rows={4} placeholder="Twoja wiadomość..."></textarea>
            <div className="g-recaptcha" data-sitekey="6LcQLqctAAAAAInSl-Q_zsK4QJcv3EKCtSjq7qMe"></div>
            <button name='submit' value="Sended" type="submit">Wyślij</button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <img src={logo} alt="Lestar IT" />
            <p>Bezpieczeństwo i nowoczesne technologie</p>
          </div>
          <div className="footer-links">
            <a href="/#me">O mnie</a>
            <a href="/#services">Usługi</a>
            <a href="/#prices">Cennik</a>
            <a href="/#contact">Kontakt</a>
          </div>
          <div className="footer-social">
            <a href="#"><FaGithub /></a>
            <a href="#"><FaLinkedin /></a>
            <a href="#"><FaFacebook /></a>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} Lestar IT – Wszelkie prawa zastrzeżone.
        </div>
      </footer>
    </div>
  )
}

export default MainPage