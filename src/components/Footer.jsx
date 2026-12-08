import React from 'react'
import './Footer.css'
const Footer = () => {
  return (
      <div className='container3'>
          <footer>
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

            
                  </ul>
              </nav>

          </footer>

          <div className="made">
              <span>© 2026 Azizbek Kerezov. All rights reserved.</span>

              <hr />
              <div className="links_footer">
                  <a href="https://github.com/ZENTRIXXX/Learn_git/pull/1" >
                      GitHub  ↗
                  </a>
                  <a href="#">LinkedIn  ↗</a>
                  <a href="https://t.me/Zentrixxx_m">Telegram ↗</a>

              </div>
          </div>
    </div>
  )
}

export default Footer