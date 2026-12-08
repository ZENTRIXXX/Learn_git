import React from 'react'

import './Hero.css'
import sculpture from '../../public/images/sculpture.png'

const Hero = () => {
  return (
      <div className="container2">
          <main>
              <div className="right">
                  <p>AVAILABLE FOR OPPORTUNITIES</p>
                  <h1>Building Digital <br />
                      Experiences That <br />
                      <span>Make an Impact.</span></h1>
                  
                  <p class="about">I'm Azizbek Kerezov, a Full-Stack Developer passionate about building scalable <br /> web applications, intuitive interfaces, and meaningful digital products.</p>

                  <div className="buttons">
                      <button>View My Projects  ↗</button>
                      <button>Download CV  ↓</button>
                  </div>

                  <div className="links">
                      <a href="https://github.com/ZENTRIXXX/Learn_git/pull/1" >
                          GitHub  ↗
                      </a>
                      <a href="#">LinkedIn  ↗</a>

                  </div>
              </div>

              <div className="left">
                  
                 <img src={sculpture} alt="sculpture" />
              </div>
          </main>

          <div className="foot">
              <p>BASED IN NAMANGAN, UZBEKISTAN   /   WORKING WORLDWIDE</p>
              <p>SCROLL TO EXPLORE  ↓</p>
          </div>
    </div>
  )
}

export default Hero