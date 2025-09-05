const Education = () => {
  const educationData = [
    {
      degree: "B. Tech in Computer Science Engineering",
      school: "The NorthCap University, Gurugram",
      period: "2022 - 2026",
      details: "CGPA (up to 6TH Semester): 9.20*"
    },
    {
      degree: "Class X & XII (ICSE)",
      school: "Lord Jesus Public School, Gurugram",
      period: "2019 – 2021",
      details: "Class X: 90.6% | Class XII: 91.6%"
    }
  ]

  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Education</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto"></div>
            <p className="text-text-secondary mt-6 max-w-2xl mx-auto">
              My academic journey and educational background that has shaped my technical expertise.
            </p>
          </div>

          {/* Education Timeline */}
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {educationData.map((edu, index) => (
                <div key={index} className="glass rounded-2xl p-8">
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-accent-blue to-accent-purple rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                      <p className="text-accent-blue font-semibold text-lg mb-2">{edu.school}</p>
                      <div className="flex items-center space-x-4 mb-3">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-accent-purple/20 text-accent-purple">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-text-secondary">{edu.details}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievement Highlight */}
          <div className="mt-16 text-center">
            <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">Academic Excellence</h3>
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold gradient-text mb-2">9.20</div>
                  <div className="text-text-secondary">Current CGPA</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold gradient-text mb-2">90.6%</div>
                  <div className="text-text-secondary">Class X</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold gradient-text mb-2">91.6%</div>
                  <div className="text-text-secondary">Class XII</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education 