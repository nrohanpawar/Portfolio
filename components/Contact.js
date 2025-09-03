function Contact() {
  try {
    return (
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-[var(--section-contact)]" data-name="contact" data-file="components/Contact.js">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Get In Touch</span>
            </h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
              Ready to discuss cybersecurity challenges, collaboration opportunities, or forensic investigations? Let's connect and explore how we can work together.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="cyber-card text-center">
              <div className="w-16 h-16 bg-[var(--primary-color)] rounded-lg flex items-center justify-center mx-auto mb-4">
                <div className="icon-mail text-2xl text-black"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[var(--text-primary)]">Professional Inquiries</h3>
              <p className="text-[var(--text-secondary)] mb-4">For consulting, forensic analysis, or security assessments</p>
              <button className="btn-primary">
                Contact Me
              </button>
            </div>
            
            <div className="cyber-card text-center">
              <div className="w-16 h-16 bg-[var(--accent-color)] rounded-lg flex items-center justify-center mx-auto mb-4">
                <div className="icon-users text-2xl text-black"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[var(--text-primary)]">Collaboration</h3>
              <p className="text-[var(--text-secondary)] mb-4">For research partnerships and knowledge sharing</p>
              <button className="btn-primary bg-[var(--accent-color)] hover:bg-[var(--primary-color)]">
                Let's Collaborate
              </button>
            </div>
          </div>
          
          <div className="cyber-card">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                  <div className="icon-shield text-2xl text-black"></div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-[var(--text-primary)]">Rohan Pawar</h4>
                  <p className="text-[var(--text-secondary)]">Digital Forensics & Incident Response Analyst</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[var(--card-bg)] border border-[var(--primary-color)] rounded-lg flex items-center justify-center cursor-pointer hover:bg-[var(--primary-color)] transition-colors group">
                  <div className="icon-linkedin text-lg text-[var(--primary-color)] group-hover:text-black"></div>
                </div>
                <div className="w-12 h-12 bg-[var(--card-bg)] border border-[var(--primary-color)] rounded-lg flex items-center justify-center cursor-pointer hover:bg-[var(--primary-color)] transition-colors group">
                  <div className="icon-github text-lg text-[var(--primary-color)] group-hover:text-black"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Contact component error:', error);
    return null;
  }
}
