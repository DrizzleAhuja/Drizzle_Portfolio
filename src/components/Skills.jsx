const Skills = () => {
  const skillCategories = [
    {
      category: "Languages",
      skills: [
        { name: "Java", color: "from-orange-500 to-red-500" },
        { name: "Python", color: "from-blue-500 to-cyan-500" },
        { name: "C", color: "from-gray-500 to-blue-600" },
        { name: "JavaScript", color: "from-yellow-400 to-orange-500" }
      ]
    },
    {
      category: "Frontend",
      skills: [
        { name: "HTML", color: "from-orange-500 to-red-500" },
        { name: "CSS", color: "from-blue-500 to-purple-500" },
        { name: "React.js", color: "from-cyan-400 to-blue-500" },
        { name: "Redux", color: "from-purple-500 to-pink-500" },
        { name: "Tailwind CSS", color: "from-cyan-500 to-blue-600" },
        { name: "Bootstrap", color: "from-purple-500 to-indigo-600" }
      ]
    },
    {
      category: "Backend",
      skills: [
        { name: "Node.js", color: "from-green-500 to-emerald-500" },
        { name: "Express.js", color: "from-gray-600 to-gray-800" },
        { name: "Mongoose", color: "from-green-600 to-emerald-600" },
        { name: "Spring Boot", color: "from-green-500 to-emerald-600" }
      ]
    },
    {
      category: "Databases",
      skills: [
        { name: "MongoDB", color: "from-green-500 to-emerald-500" },
        { name: "SQL", color: "from-blue-500 to-indigo-600" },
        { name: "MongoDB Compass", color: "from-green-500 to-emerald-600" }
      ]
    },
    {
      category: "Tools",
      skills: [
        { name: "Git", color: "from-orange-500 to-red-500" },
        { name: "Postman", color: "from-orange-400 to-red-500" },
        { name: "Cloudinary", color: "from-blue-500 to-cyan-500" },
        { name: "Authentication", color: "from-purple-500 to-pink-500" }
      ]
    }
  ]

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              My <span className="gradient-text">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto"></div>
            <p className="text-text-secondary mt-6 max-w-2xl mx-auto">
              I've developed expertise in various technologies through hands-on projects and continuous learning. 
              Here's a comprehensive overview of my technical skills.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="glass rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-8 text-white flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-accent-blue to-accent-purple rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  {category.category}
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="group">
                      <div className="flex items-center space-x-3 p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-all duration-300">
                        <div className={`w-3 h-3 bg-gradient-to-r ${skill.color} rounded-full`}></div>
                        <span className="text-white font-medium">{skill.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Skills */}
          <div className="mt-16 glass rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-8 text-white text-center">Additional Expertise</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                "RESTful APIs", "Responsive Design", "Performance Optimization", 
                "Version Control", "Agile Methodologies", "Problem Solving",
                "Team Collaboration", "Continuous Learning"
              ].map((skill, index) => (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-accent-blue/20 to-accent-purple/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-text-secondary font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills 