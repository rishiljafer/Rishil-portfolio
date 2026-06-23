import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = ['home', 'about', 'projects', 'contact']
    
    // Set active section based on scroll position
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 200 // Offset for active section trigger
      
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScrollSpy)
    // Run once initially
    handleScrollSpy()

    return () => {
      window.removeEventListener('scroll', handleScrollSpy)
    }
  }, [])

  const handleNavClick = (e, id) => {
    e.preventDefault()
    const element = document.getElementById(id)
    if (element) {
      const offset = 80 // height of header
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
    window.history.pushState(null, '', `#${id}`)
  }

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md border-b border-neutral-900 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="text-lg font-bold tracking-widest text-white uppercase">
          RISHIL JAFAR<span className="text-neutral-500 font-extrabold">.</span>
        </a>
        <nav className="hidden md:flex gap-8">
          {[
            { id: 'home', label: 'Home' },
            { id: 'about', label: 'About' },
            { id: 'projects', label: 'Projects' },
            { id: 'contact', label: 'Contact' },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`text-xs font-semibold uppercase tracking-widest transition-all duration-300 relative py-1 ${
                activeSection === item.id 
                  ? 'text-white' 
                  : 'text-neutral-500 hover:text-neutral-300'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white transition-all duration-300" />
              )}
            </a>
          ))}
        </nav>
        <a 
          href="#contact" 
          onClick={(e) => handleNavClick(e, 'contact')} 
          className="hidden md:inline-block px-5 py-2 text-[10px] font-bold uppercase tracking-widest text-black bg-white hover:bg-transparent hover:text-white border border-white transition-all duration-300"
        >
          Get In Touch
        </a>
      </div>
    </header>
  )
}
