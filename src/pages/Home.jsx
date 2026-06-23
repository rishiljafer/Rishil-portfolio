import { useState } from 'react'
import { ArrowUpRight, Cpu, Code, Database, Mail, ArrowDown, Send, CheckCircle, Award, BookOpen, Heart, MapPin, Phone } from 'lucide-react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import profileImg from '../assets/profile.jpg'

const PROJECTS = [
  {
    num: "01",
    title: "IC Tester",
    description: "Developed an electronic IC tester system to identify and verify the functionality of different integrated circuits. Designed testing mechanisms for accurate fault detection.",
    tech: ["Digital Electronics", "Embedded Systems", "Hardware Testing"],
    link: "#"
  },
  {
    num: "02",
    title: "rover for pothole detection",
    titleFull: "Rover for Pothole Detection and Road Surface Repair",
    description: "Designed an automated rover capable of detecting road potholes and depositing filling material for basic road repair. Integrated sensing, motor control, and automation techniques.",
    tech: ["Embedded Systems", "Sensors", "Automation", "Motor Control"],
    link: "#"
  },
  {
    num: "03",
    title: "Automatic Pet Food Dispenser",
    description: "Designed an automated pet feeding system that dispenses food at scheduled intervals using sensors and microcontroller-based automation.",
    tech: ["Microcontrollers", "Embedded Systems", "IoT", "Automation"],
    link: "#"
  }
];

const SKILL_GROUPS = [
  {
    category: "Programming",
    items: [
      { name: "Python", value: 85 },
      { name: "Verilog (Basic)", value: 60 }
    ]
  },
  {
    category: "Electronics",
    items: [
      { name: "Digital Logic Design", value: 80 },
      { name: "Embedded Systems", value: 85 },
      { name: "Microcontrollers", value: 80 },
      { name: "Linear ICs", value: 75 }
    ]
  },
  {
    category: "Tools & Software",
    items: [
      { name: "Vivado", value: 65 },
      { name: "Keil µVision", value: 75 },
      { name: "Proteus", value: 80 },
      { name: "LTspice", value: 75 }
    ]
  }
];

const TIMELINE = [
  {
    type: "internship",
    title: "Digital System Prototyping Using FPGAs",
    institution: "National Institute of Electronics and Information Technology (NIELIT), Calicut",
    date: "June 2025",
    details: [
      "Learned FPGA architecture fundamentals.",
      "Developed basic digital systems using FPGA development tools.",
      "Worked on digital circuit implementation and testing."
    ]
  },
  {
    type: "education",
    title: "B.Tech in Electronics and Communication Engineering",
    institution: "NSS College of Engineering, Palakkad",
    date: "2022 - Present",
    scoreType: "CGPA",
    score: "6.49"
  },
  {
    type: "education",
    title: "Class XII (Kerala State Board)",
    institution: "MESHSS Mampad",
    date: "2020 - 2022",
    scoreType: "Score",
    score: "1156/1200 (96.33%)"
  },
  {
    type: "education",
    title: "Class X (Kerala State Board)",
    institution: "MESHSS Mampad",
    date: "2020",
    scoreType: "Result",
    score: "Full A+ (CGPA 10/10)"
  }
];

const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.76.459 3.473 1.33 4.985L2 22l5.176-1.358c1.464.798 3.1 1.218 4.831 1.221h.005c5.503 0 9.987-4.482 9.987-9.988 0-2.668-1.039-5.176-2.927-7.065C17.186 2.155 14.68 2 12.012 2zm6.918 14.175c-.3.84-1.503 1.545-2.079 1.602-.576.057-1.155.087-3.693-.918-3.243-1.287-5.328-4.578-5.49-4.797-.162-.219-1.299-1.728-1.299-3.297 0-1.569.822-2.34 1.116-2.658.294-.318.648-.399.864-.399.216 0 .432.003.618.012.195.009.459-.072.717.552.27.654.918 2.241.999 2.409.081.168.135.366.021.594-.114.228-.171.396-.342.597-.171.201-.36.45-.516.603-.174.171-.357.357-.153.708.204.351.906 1.494 1.944 2.418 1.338 1.191 2.466 1.563 2.823 1.734.357.171.567.144.78-.102.213-.246.918-1.071 1.164-1.437.246-.366.492-.306.822-.18.33.123 2.097.99 2.457 1.17.36.18.6.27.69.42.09.15.09.87-.21 1.71z" />
  </svg>
)

export default function Home() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  // Framer Motion 3D card tilt variables
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useTransform(y, [-150, 150], [15, -15]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-150, 150], [-15, 15]), { stiffness: 300, damping: 30 })

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = event.clientX - rect.left - width / 2
    const mouseY = event.clientY - rect.top - height / 2
    x.set(mouseX)
    y.set(mouseY)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  // Configure WhatsApp number (India country code + number)
  const WHATSAPP_NUMBER = "919074612206"

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields before sending via WhatsApp.")
      return
    }
    const messageText = `Hi Rishil,
My name is ${formData.name}.
Email: ${formData.email}

Message:
${formData.message}`
    
    const encodedMessage = encodeURIComponent(messageText)
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      const offset = 80
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = el.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }


  return (
    <div className="bg-black text-neutral-200">
      {/* Hero Section */}
      <section id="home" className="min-h-screen relative flex items-center pt-24 pb-16 overflow-hidden border-b border-neutral-900">
        {/* Architectural Tech Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c0c_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0c_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>
        
        <div className="absolute top-32 right-12 text-[10px] font-mono text-neutral-600 tracking-widest uppercase hidden lg:block">
          [ DEPT: ELECTRONICS &amp; COMMUNICATION ]
        </div>
        <div className="absolute bottom-32 left-12 text-[10px] font-mono text-neutral-600 tracking-widest uppercase hidden lg:block">
          [ MALAPPURAM, KERALA, INDIA ]
        </div>

        <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block text-[10px] font-bold tracking-widest uppercase text-neutral-400 mb-6 border border-neutral-800 bg-neutral-950/20 px-3 py-1 rounded-full">
                ECE Engineering Student
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-6 leading-none">
                Rishil Jafar EK<span className="text-neutral-500">.</span>
              </h1>
              <h2 className="text-base md:text-xl font-mono text-neutral-450 tracking-wide mb-6">
                Passionate about Embedded Systems, Digital Electronics, FPGA Development, and AI-driven Technologies.
              </h2>
              <p className="text-neutral-500 max-w-xl text-sm md:text-base mb-10 leading-relaxed">
                Motivated B.Tech student in Electronics and Communication Engineering at NSS College of Engineering. Focused on developing robust electronic systems, digital hardware designs, and applying engineering values to real-world electronics challenges.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Button onClick={() => scrollToSection('projects')} className="w-full sm:w-auto uppercase tracking-widest text-[10px] font-bold py-3.5 px-8">
                  Explore Work
                </Button>
                <a 
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-8 py-3.5 border border-neutral-800 hover:border-neutral-600 text-neutral-300 hover:text-white text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 bg-neutral-950/10 hover:bg-neutral-900/30 flex items-center justify-center gap-2 text-center"
                >
                  Download CV <ArrowDown className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-5 flex justify-center lg:justify-end" style={{ perspective: 1000 }}>
              <motion.div 
                className="relative group cursor-pointer"
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                {/* Thin tech corner markers */}
                <div className="absolute -top-3 -left-3 w-4 h-4 border-t border-l border-neutral-850" style={{ transform: "translateZ(30px)" }}></div>
                <div className="absolute -top-3 -right-3 w-4 h-4 border-t border-r border-neutral-850" style={{ transform: "translateZ(30px)" }}></div>
                <div className="absolute -bottom-3 -left-3 w-4 h-4 border-b border-l border-neutral-850" style={{ transform: "translateZ(30px)" }}></div>
                <div className="absolute -bottom-3 -right-3 w-4 h-4 border-b border-r border-neutral-850" style={{ transform: "translateZ(30px)" }}></div>
                
                {/* Image frame */}
                <div 
                  className="border border-neutral-900 p-2 bg-neutral-900/40 backdrop-blur-sm group-hover:border-neutral-700 rounded-2xl transition-all duration-500 shadow-md"
                  style={{ transform: "translateZ(10px)" }}
                >
                  <img 
                    src={profileImg} 
                    alt="Rishil Jafar EK" 
                    className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-xl filter grayscale contrast-110 opacity-90 group-hover:opacity-100 group-hover:filter-none transition-all duration-500" 
                    style={{ transform: "translateZ(20px)" }}
                  />
                </div>
                
                {/* Description tag */}
                <div className="absolute -bottom-6 right-0 text-[8px] font-mono text-neutral-650 tracking-widest uppercase" style={{ transform: "translateZ(25px)" }}>
                  ACTIVE_SYS // RISHIL_ECE_NSS
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me & Timeline Section */}
      <section id="about" className="py-32 border-b border-neutral-900 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
            {/* Left Header Column */}
            <div className="lg:col-span-4">
              <div className="sticky top-28">
                <span className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase">01 / OVERVIEW</span>
                <h3 className="text-3xl font-extrabold text-white tracking-tight mt-3">About &amp; Journey</h3>
                <p className="text-xs text-neutral-500 mt-4 leading-relaxed max-w-xs">
                  My background, academic performance, and practical training timeline in engineering.
                </p>
                <div className="w-12 h-[2px] bg-neutral-800 mt-6 hidden lg:block"></div>
              </div>
            </div>
            {/* Right Content Column */}
            <div className="lg:col-span-8 space-y-12">
              <div className="space-y-6">
                <p className="text-lg md:text-xl text-neutral-300 font-light leading-relaxed">
                  I am a highly motivated student pursuing my B.Tech in Electronics and Communication Engineering at NSS College of Engineering, Palakkad.
                </p>
                <p className="text-neutral-455 leading-relaxed text-sm">
                  My primary focus lies in embedded logic design, microcontroller platforms, and digital circuit prototyping. Having worked on practical hardware tasks and FPGA models during my coursework, I strive to design functional systems that optimize hardware resources and integrate seamlessly with intelligent programming environments.
                </p>
              </div>

              {/* Combined Timeline for Education & Internship */}
              <div className="pt-10 border-t border-neutral-900">
                <h4 className="text-xs font-mono text-neutral-400 tracking-widest uppercase mb-8">Education &amp; Experience Timeline</h4>
                
                <div className="relative border-l border-neutral-900 ml-4 space-y-10">
                  {TIMELINE.map((item, idx) => (
                    <div key={idx} className="relative pl-8 group">
                      {/* Timeline Dot Indicator */}
                      <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 transition-all duration-300 bg-black ${
                        item.type === 'internship' 
                          ? 'border-white group-hover:scale-125' 
                          : 'border-neutral-750 group-hover:border-white'
                      }`}></div>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded bg-neutral-900/60 text-neutral-400 border border-neutral-800/50">
                          {item.type}
                        </span>
                        <span className="text-[10px] font-mono text-neutral-500">{item.date}</span>
                      </div>
                      
                      <h5 className="font-bold text-white text-base group-hover:text-neutral-350 transition-colors">
                        {item.title}
                      </h5>
                      <p className="text-neutral-400 text-xs mt-1">{item.institution}</p>
                      
                      {item.score && (
                        <div className="inline-block mt-3 bg-neutral-950 border border-neutral-900 px-3 py-1 text-[11px] font-mono text-neutral-350">
                          {item.scoreType}: <span className="text-white font-bold">{item.score}</span>
                        </div>
                      )}

                      {item.details && (
                        <ul className="mt-3 space-y-2">
                          {item.details.map((detail, dIdx) => (
                            <li key={dIdx} className="text-xs text-neutral-550 flex items-start gap-2">
                              <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full mt-1.5"></span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 border-b border-neutral-900 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
            {/* Left Header Column */}
            <div className="lg:col-span-4">
              <div className="sticky top-28">
                <span className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase">02 / EXPERTISE</span>
                <h3 className="text-3xl font-extrabold text-white tracking-tight mt-3">Skills &amp; Technologies</h3>
                <p className="text-xs text-neutral-500 mt-4 leading-relaxed max-w-xs">
                  My technical capability chart covering programming languages, hardware structures, and simulation environments.
                </p>
                <div className="w-12 h-[2px] bg-neutral-800 mt-6 hidden lg:block"></div>
              </div>
            </div>
            
            {/* Right Content Column */}
            <div className="lg:col-span-8 space-y-10">
              {SKILL_GROUPS.map((group, groupIdx) => (
                <div key={groupIdx} className="space-y-6">
                  <h4 className="text-xs font-mono text-neutral-300 tracking-widest uppercase border-b border-neutral-900 pb-2">
                    {group.category}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {group.items.map((skill, skillIdx) => (
                      <div key={skillIdx} className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="font-semibold text-neutral-350">{skill.name}</span>
                          <span className="font-mono text-neutral-400">{skill.value}%</span>
                        </div>
                        {/* Progress Bar Track */}
                        <div className="h-2 bg-neutral-950 border border-neutral-900 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-white rounded-full animate-progress"
                            style={{ width: `${skill.value}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 border-b border-neutral-900 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
            {/* Left Header Column */}
            <div className="lg:col-span-4">
              <div className="sticky top-28">
                <span className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase">03 / CREATIONS</span>
                <h3 className="text-3xl font-extrabold text-white tracking-tight mt-3">Selected Projects</h3>
                <p className="text-xs text-neutral-500 mt-4 leading-relaxed max-w-xs">
                  Academic design prototypes built utilizing microcontrollers, logic IC verification systems, and smart sensor feedback systems.
                </p>
                <div className="w-12 h-[2px] bg-neutral-800 mt-6 hidden lg:block"></div>
              </div>
            </div>
            
            {/* Right Content Column */}
            <div className="lg:col-span-8 space-y-8">
              {PROJECTS.map((project, idx) => (
                <div 
                  key={idx} 
                  className="group relative border border-neutral-900 bg-neutral-950/20 p-8 md:p-10 rounded-xl hover:border-neutral-700 hover:bg-neutral-900/30 transition-all duration-300 hover:shadow-lg hover:shadow-neutral-900/10"
                >
                  <div className="absolute top-6 right-8 text-4xl font-extrabold text-neutral-900 group-hover:text-neutral-800 transition-colors duration-300 font-mono select-none">
                    {project.num}
                  </div>
                  <div className="relative z-10">
                    <h4 className="text-lg md:text-xl font-bold text-white mb-4 group-hover:text-neutral-300 transition-colors">
                      {project.titleFull || project.title}
                    </h4>
                    <p className="text-neutral-450 text-xs md:text-sm leading-relaxed mb-6 max-w-2xl">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, techIdx) => (
                        <span key={techIdx} className="text-[9px] font-mono text-neutral-300 border border-neutral-900 bg-neutral-950 px-2.5 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a 
                      href={project.link} 
                      className="inline-flex items-center gap-2 text-[10px] font-bold font-mono text-neutral-400 hover:text-white uppercase tracking-widest transition-colors"
                    >
                      Verify Project <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications, Hobbies & Interests Grid */}
      <section id="additional" className="py-32 border-b border-neutral-900 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
            {/* Left Header Column */}
            <div className="lg:col-span-4">
              <div className="sticky top-28">
                <span className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase">04 / ADDITIONAL</span>
                <h3 className="text-3xl font-extrabold text-white tracking-tight mt-3">Interests &amp; Details</h3>
                <p className="text-xs text-neutral-500 mt-4 leading-relaxed max-w-xs">
                  My key certification details, professional directions, and recreational hobbies.
                </p>
                <div className="w-12 h-[2px] bg-neutral-800 mt-6 hidden lg:block"></div>
              </div>
            </div>
            
            {/* Right Content Column */}
            <div className="lg:col-span-8">
              <div className="grid md:grid-cols-3 gap-6">
                {/* Certifications Card */}
                <div className="border border-neutral-900 bg-neutral-900/10 p-6 rounded-xl hover:border-neutral-700 transition-all">
                  <div className="mb-4">
                    <Award className="w-5 h-5 text-neutral-450" />
                  </div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Certifications</h4>
                  <ul className="space-y-3">
                    <li className="text-xs text-neutral-450 leading-relaxed">
                      <span className="font-semibold text-white">NPTEL:</span> Introduction to Internet of Things
                    </li>
                  </ul>
                </div>

                {/* Interests Card */}
                <div className="border border-neutral-900 bg-neutral-900/10 p-6 rounded-xl hover:border-neutral-700 transition-all">
                  <div className="mb-4">
                    <BookOpen className="w-5 h-5 text-neutral-450" />
                  </div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Interests</h4>
                  <ul className="space-y-2">
                    {["Embedded Systems", "Digital Electronics", "Artificial Intelligence", "Technology Trends"].map((item, idx) => (
                      <li key={idx} className="text-xs text-neutral-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hobbies Card */}
                <div className="border border-neutral-900 bg-neutral-900/10 p-6 rounded-xl hover:border-neutral-700 transition-all">
                  <div className="mb-4">
                    <Heart className="w-5 h-5 text-neutral-450" />
                  </div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Hobbies</h4>
                  <ul className="space-y-2">
                    {["Playing Football", "Watching Movies"].map((item, idx) => (
                      <li key={idx} className="text-xs text-neutral-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
            {/* Left Header Column */}
            <div className="lg:col-span-4">
              <div className="sticky top-28">
                <span className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase">05 / GET IN TOUCH</span>
                <h3 className="text-3xl font-extrabold text-white tracking-tight mt-3">Contact Info</h3>
                <p className="text-xs text-neutral-500 mt-4 leading-relaxed max-w-xs">
                  Connect via email, phone, or instant WhatsApp messaging to discuss engineering projects or job opportunities.
                </p>
                
                <div className="mt-8 space-y-4 flex flex-col items-start text-xs font-mono text-neutral-450">
                  <a href="mailto:rishiljafer12@gmail.com" className="inline-flex items-center gap-3 hover:text-white transition-colors duration-300">
                    <Mail className="w-4 h-4 text-neutral-400" /> rishiljafer12@gmail.com
                  </a>
                  <a href="tel:+919074612206" className="inline-flex items-center gap-3 hover:text-white transition-colors duration-300">
                    <Phone className="w-4 h-4 text-neutral-400" /> +91 90746 12206
                  </a>
                  <span className="inline-flex items-center gap-3 text-neutral-500">
                    <MapPin className="w-4 h-4 text-neutral-400" /> Malappuram, Kerala, India
                  </span>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-neutral-400 hover:text-white transition-colors duration-300 pt-2">
                    <WhatsAppIcon className="w-4 h-4" /> Chat on WhatsApp
                  </a>
                </div>
                <div className="w-12 h-[2px] bg-neutral-800 mt-8 hidden lg:block"></div>
              </div>
            </div>
            
            {/* Right Content Column */}
            <div className="lg:col-span-8">
              <div className="border border-neutral-900 bg-neutral-900/10 p-8 md:p-12 rounded-xl">
                <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase">Your Name</label>
                      <Input 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe" 
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase">Email Address</label>
                      <Input 
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com" 
                        required 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase">Your Message</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="6"
                      required
                      className="w-full px-4 py-3 bg-neutral-950/40 border border-neutral-850 focus:border-white hover:border-neutral-700 focus:outline-none text-white transition-all duration-300 placeholder:text-neutral-500 text-sm resize-none"
                      placeholder="Hello, I'd like to discuss..."
                    ></textarea>
                  </div>
                  
                  <div className="pt-4">
                    <button 
                      type="submit" 
                      className="w-full py-4 px-6 bg-white hover:bg-transparent text-black hover:text-white border border-white font-semibold text-[10px] uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      Send Message via WhatsApp <WhatsAppIcon className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
