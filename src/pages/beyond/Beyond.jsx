
import React from 'react'
import './Beyond.css'

const Beyond = () => {

    const activities = [
        {
            number: '01',
            title: 'Frontend Development Instructor',
            description: 'Making JavaScript and React approachable.'
        },
        {
            number: '02',
            title: 'Student Mentoring',
            description: 'Guidance, feedback, and the confidence to grow.'
        },
        {
            number: '03',
            title: 'Practical Project-Based Learning',
            description: 'Real briefs. Real challenges. Real progress.'
        },
        {
            number: '04',
            title: 'Technical Knowledge Sharing',
            description: 'Because what we learn is better when shared.'
        }
    ]

    return (
        <section id="beyond">

            {/* BEYOND CODING */}

            <div className="beyond-section">

                <div className="beyond-left">

                    <span>05 / GROWING TOGETHER</span>

                    <h2>Beyond Coding</h2>

                    <h3>
                        Good developers build.
                        <br />
                        Great communities share.
                    </h3>

                    <p>
                        Helping the next generation turn curiosity into
                        confidence, one project at a time.
                    </p>

                    <div className="beyond-stat">

                        <h2>100+</h2>

                        <p>
                            Students mentored.
                            <br />
                            Countless possibilities.
                        </p>

                    </div>

                </div>


                <div className="beyond-right">

                    {activities.map((item) => (

                        <div className="beyond-item" key={item.number}>

                            <span>{item.number}</span>

                            <div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>

                        </div>

                    ))}

                </div>

            </div>


            {/* BUILD TOGETHER */}

            <div className="build-section">

                <div className="build-heading">

                    <span>06 / HAVE SOMETHING IN MIND?</span>

                    <h1>
                        Let's Build Something
                        <br />
                        Great Together
                    </h1>

                    <p>
                        Have an interesting project or opportunity?
                        <br />
                        I'd love to hear about it.
                    </p>

                </div>


                <div className="build-content">

                    <div className="build-left">

                        <h3>Get in Touch</h3>

                        <p>
                            Whether it's a project, collaboration,
                            or just a conversation about technology,
                            feel free to reach out.
                        </p>

                        <div className="build-links">

                            <div>
                                <span>EMAIL</span>
                                <a href="azizbee353@gmail.com">
                                    hello@example.com ↗
                                </a>
                            </div>

                            <div>
                                <span>TELEGRAM</span>
                                <a href="https://t.me/Zentrixxx_m">
                                    @yourusername ↗
                                </a>
                            </div>

                            <div>
                                <span>ELSEWHERE</span>

                                <div className="build-socials">
                                    <a href="https://github.com/ZENTRIXXX/Learn_git/pull/3">GitHub ↗</a>
                                    <a href="#">LinkedIn ↗</a>
                                </div>
                            </div>

                        </div>

                    </div>


                    <div className="build-right">

                        <form onSubmit={(e) => e.preventDefault()}>

                            <div className="build-form-row">

                                <div className="build-group">
                                    <label>Name</label>
                                    <input
                                        type="text"
                                        placeholder="Your name"
                                        required
                                    />
                                </div>

                                <div className="build-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        required
                                    />
                                </div>

                            </div>


                            <div className="build-group">
                                <label>Subject</label>
                                <input
                                    type="text"
                                    placeholder="What is it about?"
                                    required
                                />
                            </div>


                            <div className="build-group">
                                <label>Message</label>
                                <textarea
                                    placeholder="Tell me about your project..."
                                    required
                                ></textarea>
                            </div>


                            <button type="submit">
                                Send Message ↗
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default Beyond
