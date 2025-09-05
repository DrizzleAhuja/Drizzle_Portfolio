const Projects = () => {
  const projects = [
    {
      title: "FitSync – AI-Based Personalized Fitness Coach",
      description: "A comprehensive MERN stack platform integrating AI for personalized virtual training and nutrition tracking. Features dynamic BMI calculator and AI-driven workout plan generator tailored to individual fitness goals.",
      techStack: ["MERN Stack", "Google Auth", "Hugging Face API", "OpenCV", "Python", "YOLOv8"],
      image: "fitness",
      date: "March 2025",
      features: [
        "AI-powered personalized workout plans",
        "Real-time fitness tracking",
        "Nutrition monitoring and recommendations",
        "Dynamic BMI calculator",
        "Virtual training sessions"
      ],
      github: "#",
      live: "#"
    },
    {
      title: "Lost and Found Website",
      description: "A comprehensive platform for The NorthCap University that allows users to report and recover lost items. Features secure login, OTP verification, photo uploads, admin controls and detailed time logs.",
      techStack: ["MERN Stack", "Redux", "Google Auth", "OTP", "Cloudinary"],
      image: "lostfound",
      date: "October 2024",
      features: [
        "Secure user authentication",
        "OTP verification system",
        "Photo upload functionality",
        "Admin dashboard",
        "Real-time notifications"
      ],
      github: "#",
      live: "#"
    }
  ]

  const getProjectIcon = (image) => {
    switch (image) {
      case 'fitness':
        return (
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        )
      case 'lostfound':
        return (
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        )
      default:
        return (
          <div className="w-16 h-16 bg-gradient-to-r from-accent-blue to-accent-purple rounded-xl flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
        )
    }
  }

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto"></div>
            <p className="text-text-secondary mt-6 max-w-2xl mx-auto">
              Here are some of my recent projects that showcase my skills in full-stack development, 
              AI integration, and creating user-friendly applications.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {projects.map((project, index) => (
              <div key={index} className="group">
                                 <div className="glass rounded-2xl p-8 h-full card-3d">
                  {/* Project Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      {getProjectIcon(project.image)}
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                        <span className="text-accent-blue text-sm font-medium">{project.date}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-text-secondary mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-white mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, techIndex) => (
                        <span key={techIndex} className="px-3 py-1 bg-accent-blue/20 text-accent-blue text-xs rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-white mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2 text-text-secondary text-sm">
                          <div className="w-1.5 h-1.5 bg-accent-blue rounded-full"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-4">
                    <button className="flex-1 px-4 py-2 bg-gradient-to-r from-accent-blue to-accent-purple text-white font-medium rounded-lg hover:shadow-lg hover:shadow-accent-blue/25 transition-all duration-300 transform hover:scale-105">
                      View Live
                    </button>
                    <button className="flex-1 px-4 py-2 border-2 border-accent-blue text-accent-blue font-medium rounded-lg hover:bg-accent-blue hover:text-white transition-all duration-300 transform hover:scale-105">
                      View Code
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* More Projects Section */}
          <div className="text-center">
            <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">More Projects Coming Soon</h3>
              <p className="text-text-secondary mb-6">
                I'm constantly working on new projects and learning new technologies. 
                Stay tuned for more exciting developments!
              </p>
              <div className="flex justify-center space-x-4">
                <button className="px-6 py-3 bg-gradient-to-r from-accent-blue to-accent-purple text-white font-medium rounded-lg hover:shadow-lg hover:shadow-accent-blue/25 transition-all duration-300 transform hover:scale-105">
                  View All Projects
                </button>
                <button className="px-6 py-3 border-2 border-accent-blue text-accent-blue font-medium rounded-lg hover:bg-accent-blue hover:text-white transition-all duration-300 transform hover:scale-105">
                  GitHub Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects 