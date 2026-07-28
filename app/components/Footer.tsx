"use client";

export default function Footer(): React.JSX.Element {
  return (
    <footer id="contact" className="relative py-20 px-6 border-t border-white/10 overflow-hidden">
      {/* Background Glow Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none -z-10"></div>
      
      {/* Subtle floating particles (CSS-based standard tailwind animations) */}
      <div className="absolute w-2 h-2 bg-purple-400 rounded-full top-20 left-10 animate-ping opacity-20"></div>
      <div className="absolute w-3 h-3 bg-blue-400 rounded-full bottom-40 right-20 animate-bounce opacity-20"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center mb-20">
          {/* Left Side: Contact Info */}
          <div className="transition-all duration-700 ease-out opacity-100 translate-y-0">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight drop-shadow-md">
              Let’s Connect
            </h2>

            <p className="text-lg text-white/70 max-w-xl mb-10 leading-relaxed">
              I’m a GenAI Artist with a strong focus on cinematic storytelling and AI-generated video content. 
              Open to opportunities where I can design meaningful, visually stunning digital experiences.
            </p>

            {/* CTAs */}
            <div className="space-y-6">
              <a
                href="mailto:khobaremaheshwari22@gmail.com"
                className="inline-flex items-center gap-3 text-lg sm:text-xl font-medium text-purple-400 hover:text-purple-300 transition-all hover:scale-[1.02]"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-500/10 border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
                khobaremaheshwari22@gmail.com
              </a>

              <div className="flex items-center gap-3 text-white/80">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
                </span>
                <span className="font-medium text-green-400/90 tracking-wide">Available for freelance & full-time roles</span>
              </div>
            </div>

          </div>

          {/* Right Side: Modern Contact Form */}
          <div className="relative group perspective-1000">
            {/* Soft backdrop glow mapped to form */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 z-0"></div>
            
            <form 
              action="https://formsubmit.co/khobaremaheshwari22@gmail.com" 
              method="POST"
              className="relative p-8 sm:p-10 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl z-10 flex flex-col gap-6"
            >
              {/* Optional: Configuration fields for FormSubmit */}
              <input type="hidden" name="_subject" value="New Portfolio Contact Submission" />
              <input type="hidden" name="_captcha" value="false" />

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-white/70 ml-1 drop-shadow-sm">Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  placeholder="John Doe"
                  className="w-full px-5 py-4 rounded-xl bg-black/40 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all duration-300"
                />
              </div>
              
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-white/70 ml-1 drop-shadow-sm">Email</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="john@example.com"
                  className="w-full px-5 py-4 rounded-xl bg-black/40 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all duration-300"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-white/70 ml-1 drop-shadow-sm">Message</label>
                <textarea 
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full px-5 py-4 rounded-xl bg-black/40 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all duration-300 resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="mt-4 w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-blue-600 text-white font-semibold hover:from-purple-400 hover:to-blue-500 transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:-translate-y-0.5 group/btn"
              >
                Send Message 
                <svg className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </button>
            </form>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 mt-10">
          <div className="text-white/50 text-sm flex items-center gap-2">
            © {new Date().getFullYear()} Maheshwari Khobare. 
            <span className="hidden sm:inline">All rights reserved.</span>
          </div>
          <div className="text-white/50 text-sm mt-4 md:mt-0 font-medium">
            Designed & Built with <span className="text-purple-500 animate-pulse inline-block">♥</span>
          </div>
        </div>

      </div>
    </footer>
  );
}