function Hero() {
  try {
    return (
      <section id="home" className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-[var(--section-hero)]" data-name="hero" data-file="components/Hero.js">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2 text-center lg:text-left">
              <div className="inline-block bg-[var(--card-bg)] px-4 py-2 rounded-full mb-6 border border-[var(--primary-color)]">
                <span className="text-[var(--primary-color)] font-medium">Digital Forensics & Incident Response</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                I'm{' '}
                <span className="gradient-text">Rohan Pawar</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-[var(--text-secondary)] mb-8 leading-relaxed">
                Cybersecurity Expert with <span className="font-semibold text-[var(--primary-color)]">8 years</span> of experience in Digital Forensics, Incident Response, Threat Hunting, and Malware Analysis.
              </p>
              
              <p className="text-lg text-[var(--text-secondary)] mb-8">
                Protecting digital assets and investigating cyber threats with cutting-edge forensic techniques and comprehensive security analysis.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="btn-primary">
                  <span className="flex items-center gap-2">
                    <div className="icon-shield text-lg"></div>
                    View My Expertise
                  </span>
                </button>
                <button className="bg-transparent border-2 border-[var(--primary-color)] text-[var(--primary-color)] px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:bg-[var(--primary-color)] hover:text-black">
                  <span className="flex items-center gap-2">
                    <div className="icon-mail text-lg"></div>
                    Contact Me
                  </span>
                </button>
              </div>
            </div>
            
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-lg overflow-hidden border-2 border-[var(--primary-color)] shadow-2xl card-hover cyber-glow bg-[var(--card-bg)]">
                  <div className="w-full h-full bg-gradient-to-br from-[var(--card-bg)] to-[var(--secondary-color)] flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 bg-[var(--primary-color)] rounded-full flex items-center justify-center mx-auto mb-4">
                        <div className="icon-shield text-4xl text-black"></div>
                      </div>
                      <h3 className="text-xl font-bold text-[var(--text-primary)]">Cybersecurity</h3>
                      <p className="text-[var(--text-secondary)]">Professional</p>
                    </div>
                  </div>
                </div>
                
                {/* Tech floating elements */}
                <div className="absolute -top-8 -left-8 w-16 h-16 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                  <div className="icon-cpu text-xl text-black"></div>
                </div>
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-[var(--accent-color)] rounded-lg flex items-center justify-center">
                  <div className="icon-search text-xl text-black"></div>
                </div>
                <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-[var(--cyber-red)] rounded-lg flex items-center justify-center">
                  <div className="icon-bug text-lg text-white"></div>
                </div>
                <div className="absolute -bottom-4 right-8 w-10 h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                  <div className="icon-lock text-sm text-black"></div>
                </div>
                
                {/* Background tech elements */}
                <div className="floating-circle w-32 h-32 bg-[var(--primary-color)] opacity-20 -top-16 -left-16 -z-10"></div>
                <div className="floating-circle w-24 h-24 bg-[var(--accent-color)] opacity-20 -bottom-12 -right-12 -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}
