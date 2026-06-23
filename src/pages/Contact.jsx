export default function Contact() {
  return (
    <section className="py-32 relative text-center">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-brand-400 font-mono tracking-widest mb-4">What's Next?</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Get In Touch</h3>
        <p className="text-slate-400 mb-12 leading-relaxed">
          My inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <a href="mailto:hello@example.com" className="inline-block px-10 py-4 border border-brand-500 text-brand-400 font-medium rounded-md hover:bg-brand-500/10 transition-colors">
          Say Hello
        </a>
      </div>
    </section>
  )
}
