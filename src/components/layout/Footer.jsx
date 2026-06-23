import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="py-12 border-t border-neutral-900 bg-black text-neutral-500 text-[10px] tracking-widest uppercase">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="order-2 md:order-1 font-medium">&copy; {new Date().getFullYear()} Rishil Jafar EK. All Rights Reserved.</p>
        <div className="flex justify-center gap-6 order-1 md:order-2">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-300">
            <Github className="w-4 h-4" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-300">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href="mailto:rishiljafer12@gmail.com" className="hover:text-white transition-colors duration-300">
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
