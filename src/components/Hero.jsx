import React from 'react'

const Hero = () => {

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 lg:pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 sm:top-20 left-10 sm:left-20 w-48 h-48 sm:w-72 sm:h-72 bg-accent-blue/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-10 sm:right-20 w-64 h-64 sm:w-96 sm:h-96 bg-accent-purple/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center min-h-[calc(100vh-4rem)] lg:min-h-[calc(100vh-5rem)]">
          {/* Left Side - Text Content */}
          <div className="text-center lg:text-left">
            {/* Greeting */}
            <div className="mb-4 sm:mb-6">
              <span className="text-accent-blue font-medium text-lg sm:text-xl">Hi, I am</span>
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6">
              <span className="gradient-text">Drizzle Ahuja</span>
            </h1>

            {/* Title */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-lg sm:text-xl md:text-2xl text-text-secondary mb-3 sm:mb-4">
                Full Stack Developer
              </h2>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-text-secondary max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Passionate about creating innovative web solutions and turning ideas into reality. 
              Currently pursuing B.Tech in Computer Science with a strong focus on full-stack development.
            </p>
          </div>

          {/* Right Side - Coding Animation (Only on Large Screens) */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="w-full max-w-[700px] h-auto relative">
               {/* Animated Code Background */}
               <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/20 to-accent-purple/20 rounded-2xl blur-3xl animate-pulse"></div>
               
                               {/* Main Coding Container */}
                <div className="relative w-full h-full bg-dark-card rounded-2xl border border-accent-blue/30 p-4 sm:p-6 shadow-2xl">
                  {/* Terminal Header */}
                  <div className="flex items-center mb-3 sm:mb-4">
                    <div className="flex space-x-1 sm:space-x-2">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="ml-2 sm:ml-4 text-text-secondary text-xs sm:text-sm">coder@drizzle:~</div>
                  </div>
                 
                                    {/* Animated Code Lines */}
                   <div className="space-y-2 sm:space-y-3 text-left">
                     {/* Developer Profile */}
                     <div className="text-text-secondary text-xs sm:text-sm">// Developer Profile</div>
                     <div className="flex items-center">
                       <span className="text-accent-blue mr-1 sm:mr-2 text-xs sm:text-sm">const</span>
                       <span className="text-text-primary text-xs sm:text-sm">drizzle = {`{`}</span>
                     </div>
                     <div className="ml-3 sm:ml-4 space-y-1">
                       <div className="flex items-center">
                         <span className="text-accent-purple mr-1 sm:mr-2 text-xs sm:text-sm">name:</span>
                         <span className="text-accent-green text-xs sm:text-sm">'Drizzle Ahuja',</span>
                       </div>
                       <div className="flex items-center">
                         <span className="text-accent-purple mr-1 sm:mr-2 text-xs sm:text-sm">role:</span>
                         <span className="text-text-primary text-xs sm:text-sm">'Full Stack Developer',</span>
                       </div>
                       <div className="flex items-center">
                         <span className="text-accent-purple mr-1 sm:mr-2 text-xs sm:text-sm">location:</span>
                         <span className="text-text-primary text-xs sm:text-sm">'Gurugram, India',</span>
                       </div>
                       <div className="flex items-center">
                         <span className="text-accent-purple mr-1 sm:mr-2 text-xs sm:text-sm">education:</span>
                         <span className="text-text-primary text-xs sm:text-sm">'B.Tech CSE',</span>
                       </div>
                       <div className="flex items-center">
                         <span className="text-accent-purple mr-1 sm:mr-2 text-xs sm:text-sm">status:</span>
                         <span className="text-accent-green text-xs sm:text-sm">'🚀 Available for opportunities'</span>
                       </div>
                     </div>
                     <div className="text-text-primary text-xs sm:text-sm">{`}`}</div>
                     
                     {/* Current Status */}
                     <div className="text-text-secondary text-xs sm:text-sm mt-3 sm:mt-4">// Current Status</div>
                     <div className="flex items-center">
                       <span className="text-accent-blue mr-1 sm:mr-2 text-xs sm:text-sm">const</span>
                       <span className="text-text-primary text-xs sm:text-sm">currentWork = {`{`}</span>
                     </div>
                     <div className="ml-3 sm:ml-4 space-y-1">
                       <div className="flex items-center">
                         <span className="text-accent-purple mr-1 sm:mr-2 text-xs sm:text-sm">company:</span>
                         <span className="text-text-primary text-xs sm:text-sm">'Kaushal Ranjeet Pvt Ltd',</span>
                       </div>
                       <div className="flex items-center">
                         <span className="text-accent-purple mr-1 sm:mr-2 text-xs sm:text-sm">position:</span>
                         <span className="text-accent-green text-xs sm:text-sm">'Full Stack Intern',</span>
                       </div>
                       <div className="flex items-center">
                         <span className="text-accent-purple mr-1 sm:mr-2 text-xs sm:text-sm">focus:</span>
                         <span className="text-text-primary text-xs sm:text-sm">'E-commerce Platforms'</span>
                       </div>
                     </div>
                     <div className="text-text-primary text-xs sm:text-sm">{`}`}</div>
                     
                     {/* Animated Status */}
                     <div className="flex items-center mt-3 sm:mt-4">
                       <span className="text-text-primary text-xs sm:text-sm">console.log(</span>
                       <span className="text-accent-green text-xs sm:text-sm">'✨ Ready to build amazing things!'</span>
                       <span className="text-text-primary text-xs sm:text-sm">)</span>
                       <span className="w-1 sm:w-2 h-4 sm:h-5 bg-accent-blue ml-1 animate-pulse"></span>
                     </div>
                     
                     {/* Live Status Indicator */}
                     <div className="flex items-center mt-2 sm:mt-3">
                       <span className="text-accent-green text-xs sm:text-sm mr-1">●</span>
                       <span className="text-text-secondary text-xs sm:text-sm">Live - Available for collaboration</span>
                     </div>
                   </div>
                 
                 {/* Floating Code Elements */}
                 <div className="absolute top-2 sm:top-4 right-2 sm:right-4 text-accent-blue/30 text-xs animate-bounce">
                   &lt;/&gt;
                 </div>
                 <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 text-accent-purple/30 text-xs animate-bounce" style={{animationDelay: '1s'}}>
                   {`{}`}
                 </div>
               </div>
             </div>
           </div>
         </div>
       </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-text-secondary rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-text-secondary rounded-full mt-1 sm:mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero 