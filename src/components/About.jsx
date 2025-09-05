const About = () => {

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">About</span> Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto"></div>
          </div>

          {/* 4 Blocks in One Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Block 1: Developer */}
            <div className="glass rounded-2xl p-6 border border-accent-blue/20 hover:border-accent-blue/40 transition-all duration-300 group text-center">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-r from-accent-blue to-accent-purple rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Developer</h3>
                <p className="text-text-secondary text-sm">Full Stack</p>
              </div>
            </div>

            {/* Block 2: Enthusiast */}
            <div className="glass rounded-2xl p-6 border border-accent-purple/20 hover:border-accent-purple/40 transition-all duration-300 group text-center">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-r from-accent-purple to-pink-500 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Enthusiast</h3>
                <p className="text-text-secondary text-sm">Passionate</p>
              </div>
            </div>

            {/* Block 3: Problem Solver */}
            <div className="glass rounded-2xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all duration-300 group text-center">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Problem Solver</h3>
                <p className="text-text-secondary text-sm">Analytical</p>
              </div>
            </div>

            {/* Block 4: Creative */}
            <div className="glass rounded-2xl p-6 border border-orange-500/20 hover:border-orange-500/40 transition-all duration-300 group text-center">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Creative</h3>
                <p className="text-text-secondary text-sm">Innovative</p>
              </div>
            </div>
          </div>

          {/* Additional About Text */}
          <div className="mt-12">
            <div className="glass rounded-2xl p-8 border border-accent-blue/20">
              <h3 className="text-2xl font-bold mb-6 text-white">Who I Am</h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                I'm a passionate Full Stack Developer with a strong foundation in Computer Science Engineering. 
                Currently pursuing my B.Tech with an impressive CGPA of 9.20, I specialize in creating innovative 
                web solutions using modern technologies.
              </p>
              <p className="text-text-secondary leading-relaxed mb-6">
                My journey in technology started early, and I've developed a deep interest in AI, machine learning, 
                and building user-friendly applications. I love solving complex problems and turning ideas into 
                reality through code.
              </p>
              <p className="text-text-secondary leading-relaxed">
                When I'm not coding, you can find me playing cricket or kabaddi, as I believe in maintaining 
                a healthy balance between work and physical activities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About 