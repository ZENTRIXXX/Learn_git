import React from 'react'
import './Header.css'

const Header = () => {
    return (
        <div className="container">
            <header>
                <div className="logo">
                    <a href="#">
                        <h2>AK.</h2>
                        <span>Azizbek  Kerezov</span>
                    </a>
                </div>

                <nav>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#skills">Skills</a></li>
                        <li><a href="#experience">Experience</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#contact">Contact</a></li>

                        <button>Download CV  ↗</button>
                    </ul>
                </nav>
            </header>
        </div>
    )
}


export default Header