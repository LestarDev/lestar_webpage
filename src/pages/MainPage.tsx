import { FaSitemap } from "react-icons/fa";
import bg2 from "./../assets/bg2.jpg"
import logo from "./../assets/Lestar IT - logo (1).png"
import { BsShieldLockFill } from "react-icons/bs";
import { GrTest } from "react-icons/gr";
import { IoMdSettings } from "react-icons/io";

const MainPage = () => {


    return <div>
      <nav>
        <img src={logo} alt="Lestar IT logo" />
        <ul>
          <li><a href="#me">O mnie</a></li>
          <li><a href="#prices">Cennik</a></li>
          <li><a href="#contact">Kontakt</a></li>
        </ul>
      </nav>
      <svg className='wave' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#1BB95E" fill-opacity="1" d="M0,224L48,197.3C96,171,192,117,288,128C384,139,480,213,576,234.7C672,256,768,224,864,202.7C960,181,1056,171,1152,186.7C1248,203,1344,245,1392,266.7L1440,288L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path></svg>

    <section className="services-section">
        <div className="services-grid">
          <div className="service-card">
            <div className="icon-wrapper" style={{ background: "var(--primary-color)" }}>
              <span><BsShieldLockFill /></span>
            </div>
            <h3>Cyberbezpieczeństwo</h3>
            <p>Audyty, ochrona infrastruktury, zarządzanie ryzykiem – zabezpieczamy Twój biznes.</p>
            <a href="#" className="service-link">Dowiedz się więcej →</a>
          </div>

          <div className="service-card">
            <div className="icon-wrapper" style={{ background: "var(--primary-color)" }}>
              <span><FaSitemap /></span>
            </div>
            <h3>Tworzenie stron internetowych</h3>
            <p>Nowoczesne, szybkie i responsywne strony WWW dopasowane do Twoich potrzeb.</p>
            <a href="#" className="service-link">Dowiedz się więcej →</a>
          </div>

          <div className="service-card">
            <div className="icon-wrapper" style={{ background: "var(--primary-color)" }}>
              <span><GrTest /></span>
            </div>
            <h3>Pentesting</h3>
            <p>Symulacja ataków, testy penetracyjne i wykrywanie luk w systemach.</p>
            <a href="#" className="service-link">Dowiedz się więcej →</a>
          </div>

          <div className="service-card">
            <div className="icon-wrapper" style={{ background: "var(--primary-color)" }}>
              <span><IoMdSettings /></span>
            </div>
            <h3>Usługi Dedykowane</h3>
            <p>Indywidualne rozwiązania IT – od doradztwa po wdrożenia szyte na miarę.</p>
            <a href="#" className="service-link">Dowiedz się więcej →</a>
          </div>
        </div>
      </section>


    </div>
}

export default MainPage