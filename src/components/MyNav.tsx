import { useState } from "react";
import logo from "./../assets/Lestar IT - logo (1).png"
import { FaBars, FaTimes } from "react-icons/fa";


const MyNav = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
    const closeMenu = () => setIsMenuOpen(false);

    return <><nav>
            <img src={logo} alt="Lestar IT logo" />
            <ul className="nav-links">
              <li><a href="#me" onClick={closeMenu}>O mnie</a></li>
              <li><a href="#services" onClick={closeMenu}>Usługi</a></li>
              <li><a href="#prices" onClick={closeMenu}>Cennik</a></li>
              <li><a href="#contact" onClick={closeMenu}>Kontakt</a></li>
            </ul>
            <button className="hamburger" onClick={toggleMenu} aria-label="Menu">
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </nav>
            <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
                    <button className="close-menu" onClick={closeMenu} aria-label="Zamknij menu">
                      <FaTimes />
                    </button>
                    <ul>
                      <li><a href="#me" onClick={closeMenu}>O mnie</a></li>
                      <li><a href="#services" onClick={closeMenu}>Usługi</a></li>
                      <li><a href="#prices" onClick={closeMenu}>Cennik</a></li>
                      <li><a href="#contact" onClick={closeMenu}>Kontakt</a></li>
                    </ul>
                  </div>
                  {isMenuOpen && <div className="overlay" onClick={closeMenu}></div>}
            
                  <svg className='wave' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path fill="#1BB95E" fillOpacity="1" d="M0,224L48,197.3C96,171,192,117,288,128C384,139,480,213,576,234.7C672,256,768,224,864,202.7C960,181,1056,171,1152,186.7C1248,203,1344,245,1392,266.7L1440,288L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
                  </svg>
          </>
}

export default MyNav