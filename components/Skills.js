function Skills() {
  try {
    const skills = [
      { icon: 'shield', name: 'Digital Forensics', description: 'Expert in forensic analysis and evidence collection from digital devices and networks' },
      { icon: 'search', name: 'Threat Hunting', description: 'Proactive identification of advanced persistent threats and malicious activities' },
      { icon: 'bug', name: 'Malware Analysis', description: 'Reverse engineering and analysis of malicious software and attack vectors' },
      { icon: 'activity', name: 'Incident Response', description: 'Rapid containment and remediation of security incidents and breaches' },
      { icon: 'eye', name: 'Security Monitoring', description: 'Continuous monitoring and detection of suspicious network activities' },
      { icon: 'database', name: 'Log Analysis', description: 'Advanced analysis of system logs and security events for threat detection' }
    ];

    return (
      <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8 bg-[var(--section-skills)]" data-name="skills" data-file="components/Skills.js">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Core Expertise</span>
            </h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
              Specialized skills and technologies that drive effective cybersecurity defense and incident response.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="cyber-card group">
                <div className="w-16 h-16 bg-[var(--primary-color)] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[var(--accent-color)] transition-colors">
                  <div className={`icon-${skill.icon} text-2xl text-black`}></div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-[var(--text-primary)]">{skill.name}</h3>
                <p className="text-[var(--text-secondary)]">{skill.description}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <div className="cyber-card">
              <h3 className="text-2xl font-bold mb-4 text-[var(--text-primary)]">Mission Statement</h3>
              <p className="text-lg text-[var(--text-secondary)] max-w-3xl mx-auto">
                Dedicated to protecting digital infrastructure and investigating cyber threats with precision and expertise. Committed to staying ahead of emerging threats through continuous learning and advanced forensic techniques.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Skills component error:', error);
    return null;
  }
}
