import React, { useState } from 'react'
import './navbar.css'


const Navbar = () => {

    const[menuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('Inicio');
    const [mostrarInput, setMostrarInput] = useState(false);
    const toggleMenu = () => setMenuOpen(!menuOpen)

    const handleLinkClick = (link) => {
        setActiveLink(link)
        setMenuOpen(false)
    }

    const handleToggle = () => {
        setMostrarInput(!mostrarInput);
    };

   
  return (
    <nav>
        <div id='inicio' className={`navbar container ${menuOpen ? 'active' : ''}`}>
            <h1>Ani.me</h1>
            <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
                <li>
                    <a href="#inicio" className={activeLink === 'Inicio' ? 'active' : ''} onClick={() => handleLinkClick('Inicio')} >
                    Inicio
                    </a>
                </li>

                <li>
                    <a href="#lista" className={activeLink === 'Lista' ? 'active' : ''} onClick={() => handleLinkClick('Lista')}>
                    Lista
                    </a>
                </li>

                <li>
                    <a href="#genero" className={activeLink === 'Gênero' ? 'active' : ''} onClick={() => handleLinkClick('Gênero')}>
                    Gênero
                    </a>
                </li>

                <li>
                    <a href="#episodios" className={activeLink === 'Novos episódios' ? 'active' : ''} onClick={() => handleLinkClick('Novos episódios')}>
                    Novos episódios
                    </a>
                </li>
            </ul>
            
            <div className="search-container">
                  {/* Ícone de lupa - visível no mobile */}
                <div className="search-icon" onClick={handleToggle}>
                    <i class="fa-solid fa-magnifying-glass"></i>
                </div>

                    {/* Input de busca */}
                <input type="text" placeholder="Buscar" className={`btn-buscar ${mostrarInput ? "ativo" : ""}`} />
            
            </div>



            {/* menu mobile */}
            <div className='menu-toggle' onClick={toggleMenu}>
                {menuOpen ? (
                    <i className="fa-solid fa-xmark"></i>
                ) : (
                    <i className="fa-solid fa-bars"></i>
                )}
            </div> 
        </div>
        
           
    </nav>
  )
}

export default Navbar