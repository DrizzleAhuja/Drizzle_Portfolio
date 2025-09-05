import { useEffect } from 'react'

const Particles = () => {
  useEffect(() => {
    // Create simple visible background elements
    const createBackgroundElements = () => {
      const container = document.querySelector('.background-effects')
      if (!container) return

      // Clear existing elements
      container.innerHTML = ''

             // Create sparkles
       for (let i = 0; i < 100; i++) {
         const sparkle = document.createElement('div')
         sparkle.className = 'sparkle'
         sparkle.style.left = Math.random() * 100 + '%'
         sparkle.style.top = Math.random() * 100 + '%'
         sparkle.style.animationDelay = Math.random() * 2 + 's'
         container.appendChild(sparkle)
       }

       // Create flowing lines
       for (let i = 0; i < 20; i++) {
         const line = document.createElement('div')
         line.className = 'flowing-line'
         line.style.top = Math.random() * 100 + '%'
         line.style.animationDelay = Math.random() * 4 + 's'
         container.appendChild(line)
       }

       // Create glowing orbs
       for (let i = 0; i < 8; i++) {
         const orb = document.createElement('div')
         orb.className = 'glowing-orb'
         orb.style.left = Math.random() * 100 + '%'
         orb.style.top = Math.random() * 100 + '%'
         orb.style.animationDelay = Math.random() * 3 + 's'
         container.appendChild(orb)
       }
    }

    // Wait a bit for DOM to be ready
    setTimeout(createBackgroundElements, 100)

    // Recreate on resize
    window.addEventListener('resize', createBackgroundElements)
    return () => window.removeEventListener('resize', createBackgroundElements)
  }, [])

  return (
    <div className="background-effects"></div>
  )
}

export default Particles 