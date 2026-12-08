
import React from 'react'
import './About.css'

const About = () => {

    const stats = [
        {
            number: '3+',
            text: 'Years of Experience'
        },
        {
            number: '15+',
            text: 'Projects'
        },
        {
            number: '100+',
            text: 'Students Mentored'
        }
    ]

    const journey = [
        'Developing modern web applications.',
        'Building reusable UI components.',
        'Mentoring frontend development students.',
        'Teaching JavaScript and React.',
        'Working on real-world educational projects.'
    ]

    return (
        <section id="about">

            <div className="about-container">

                {/* ABOUT ME */}

                <div className="me">

                    <div className="photo">

                        <p>PORTRAIT / 01</p>

                        <h1>AK.</h1>

                        <div className="photo-bottom">
                            <span>Azizbek Kerezov</span>
                            <p>Professional portrait to be added</p>
                        </div>

                    </div>

                    <div className="description">

                        <span>01 / THE PERSON BEHIND THE PIXELS</span>

                        <h2>A Little About Me</h2>

                        <p>
                            I'm a Full-Stack Developer with around 3 years of
                            experience creating modern web applications. I work
                            across frontend and backend technologies, focusing
                            on clean architecture, performance, and great user
                            experiences. I also enjoy mentoring and teaching
                            students how to become developers.
                        </p>

                        <div className="style">
                            <p>Clean architecture</p>
                            <p>Thoughtful interfaces</p>
                            <p>Lifelong learning</p>
                        </div>

                    </div>

                </div>


                {/* STATISTICS */}

                <div className="work_time">

                    {stats.map((item, index) => (
                        <div className="stat" key={index}>

                            <h2>{item.number}</h2>

                            <p>{item.text}</p>

                        </div>
                    ))}

                </div>


                {/* PROFESSIONAL JOURNEY */}

                <div className="journey">

                    <div className="journey-head">

                        <span>03 / LEARNING. BUILDING. GROWING.</span>

                        <h2>Professional Journey</h2>

                    </div>

                    <div className="journey-content">

                        <div className="journey-date">

                            <p>October 2023 — Present</p>

                            <span>Namangan, Uzbekistan</span>

                        </div>

                        <div className="journey-info">

                            <h3>Frontend Developer & Instructor</h3>

                            <span>Algoritm Ta'lim</span>

                            <ul>
                                {journey.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default About
