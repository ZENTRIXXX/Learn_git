
import React from 'react'
import './SelectedWork.css'

const SelectedWork = () => {

    const projects = [
        {
            number: '01',
            name: 'Weather Dashboard',
            description: 'A modern weather application. Forecasts, at a glance.',
            tags: ['React', 'REST API', 'CSS3'],
            image: '/images/weather.png'
        },
        {
            number: '02',
            name: 'Fit-Lex',
            description: 'A fitness and health platform. Built for better habits.',
            tags: ['React', 'Node.js', 'MongoDB'],
            image: '/images/fitlex.png'
        },
        {
            number: '03',
            name: 'BazeAI',
            description: 'An AI-powered digital product. From thought to possibility.',
            tags: ['TypeScript', 'React', 'REST API'],
            image: '/images/bazeai.png'
        },
        {
            number: '04',
            name: 'Algorithm Coin',
            description: 'A digital platform. Making everyday progress rewarding.',
            tags: ['React', 'Redux Toolkit', 'Node.js'],
            image: '/images/coin.png'
        },
        {
            number: '05',
            name: 'TRIPI',
            description: 'A travel-related web application. Find your next somewhere.',
            tags: ['React', 'React Query', 'REST API'],
            image: '/images/tripi.png'
        },
        {
            number: '06',
            name: 'NotesPro',
            description: 'A productivity and note-taking application. Space to think.',
            tags: ['React', 'TypeScript', 'Firebase'],
            image: '/images/notespro.png'
        }
    ]

    return (
        <section id="selected-work">

            <div className="selected-container">

                <div className="selected-head">

                    <div>
                        <span>04 / BUILT WITH PURPOSE</span>
                        <h1>Selected Works</h1>
                    </div>

                    <p>
                        A selection of ideas turned into interfaces.
                        <br />
                        Concept previews shown below.
                    </p>

                </div>


                <div className="selected-grid">

                    {projects.map((project) => (

                        <div className="selected-card" key={project.number}>

                            {/* PROJECT PREVIEW */}

                          
                            <div className="selected-preview">
                                <img src={project.image} alt={project.name} />
                            </div>
                            {/* PROJECT DETAILS */}

                            <div className="selected-info">

                                <div className="selected-title">
                                    <h2>{project.name}</h2>
                                    <span>{project.number}</span>
                                </div>

                                <p>{project.description}</p>

                                <div className="selected-tags">
                                    {project.tags.map((tag) => (
                                        <span key={tag}>{tag}</span>
                                    ))}
                                </div>

                                <div className="selected-links">
                                    <a href="#" target="_blank" rel="noreferrer">
                                        Live Demo ↗
                                    </a>

                                    <a href="#" target="_blank" rel="noreferrer">
                                        GitHub Repository ↗
                                    </a>
                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    )
}

export default SelectedWork
