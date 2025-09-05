const Experience = () => {
  const experiences = [
    {
      title: "Full Stack Intern' 25",
      company: "Kaushal Ranjeet Private Limited",
      location: "Chandigarh, India",
      period: "June 2025 – Present",
      techStack: "MERN Stack, Tailwind CSS, Redux",
      responsibilities: [
        "Currently working on two e-commerce platforms, resolving frontend and backend bugs, and enhancing UI responsiveness across devices.",
        "Improving API integration, error handling, and data flow to ensure seamless and reliable user experience.",
        "Assisting with testing, performance optimization, and deployment."
      ],
      type: "current"
    },
    {
      title: "Full Stack Intern' 24",
      company: "Anemoi Technologies",
      location: "Pune, India",
      period: "June 2024 – July 2024",
      techStack: "MERN Stack, Tailwind CSS",
      responsibilities: [
        "Contributed to the development of an Ed-tech platform, collaborating with teammates to design and implement features.",
        "Improved code quality provided technical insights, and optimized project performance.",
        "Assisted in troubleshooting and resolving technical issues to meet user needs and project goals."
      ],
      type: "previous"
    }
  ]

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto"></div>
            <p className="text-text-secondary mt-6 max-w-2xl mx-auto">
              My professional journey in the tech industry, where I've gained valuable experience 
              working on real-world projects and collaborating with talented teams.
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-accent-blue to-accent-purple"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-accent-blue rounded-full border-4 border-dark-bg z-10"></div>
                  
                  {/* Content Card */}
                  <div className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                                         <div className={`glass rounded-2xl p-8 ${exp.type === 'current' ? 'border-2 border-accent-blue/30' : ''}`}>
                      {/* Current Badge */}
                      {exp.type === 'current' && (
                        <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent-blue/20 text-accent-blue mb-4">
                          <div className="w-2 h-2 bg-accent-blue rounded-full mr-2 animate-pulse"></div>
                          Currently Working
                        </div>
                      )}

                      {/* Title and Company */}
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-white mb-2">{exp.title}</h3>
                        <div className="flex items-center space-x-2 text-accent-blue font-medium">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          <span>{exp.company}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-text-secondary text-sm mt-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {/* Period */}
                      <div className="mb-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent-purple/20 text-accent-purple">
                          {exp.period}
                        </span>
                      </div>

                      {/* Tech Stack */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-white mb-2">Tech Stack:</h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.techStack.split(', ').map((tech, techIndex) => (
                            <span key={techIndex} className="px-3 py-1 bg-gray-800 text-text-secondary text-xs rounded-full">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Responsibilities */}
                      <div>
                        <h4 className="text-sm font-semibold text-white mb-3">Key Responsibilities:</h4>
                        <ul className="space-y-2">
                          {exp.responsibilities.map((resp, respIndex) => (
                            <li key={respIndex} className="flex items-start space-x-2 text-text-secondary text-sm">
                              <div className="w-1.5 h-1.5 bg-accent-blue rounded-full mt-2 flex-shrink-0"></div>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">Looking for New Opportunities</h3>
              <p className="text-text-secondary mb-6">
                I'm always excited to work on challenging projects and collaborate with innovative teams. 
                Let's discuss how I can contribute to your next project!
              </p>
              <button 
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-gradient-to-r from-accent-blue to-accent-purple text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-accent-blue/25 transition-all duration-300 transform hover:scale-105"
              >
                Let's Connect
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience 