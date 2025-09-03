function Projects() {
  try {
    const experiences = [
      {
        id: 1,
        title: "Senior DFIR Analyst",
        company: "CyberSec Solutions",
        period: "2020 - Present",
        description: "Leading digital forensics investigations and incident response for enterprise clients. Specialized in advanced persistent threat (APT) analysis and malware reverse engineering.",
        technologies: ["EnCase", "Volatility", "YARA", "Wireshark", "Splunk"],
        achievements: ["Reduced incident response time by 40%", "Led forensic analysis on 200+ security incidents"]
      },
      {
        id: 2,
        title: "Threat Hunter",
        company: "SecureNet Corp",
        period: "2018 - 2020",
        description: "Proactive threat hunting across enterprise networks using advanced analytics and threat intelligence. Developed custom detection rules and hunting methodologies.",
        technologies: ["ELK Stack", "Carbon Black", "CrowdStrike", "MITRE ATT&CK"],
        achievements: ["Identified 15+ advanced threats", "Developed 50+ custom hunting rules"]
      },
      {
        id: 3,
        title: "Malware Analyst",
        company: "CyberDefense Labs",
        period: "2016 - 2018",
        description: "Static and dynamic malware analysis, reverse engineering of sophisticated malware families, and development of detection signatures.",
        technologies: ["IDA Pro", "Ghidra", "OllyDbg", "VMware", "Cuckoo Sandbox"],
        achievements: ["Analyzed 500+ malware samples", "Published research on emerging threats"]
      }
    ];

    return (
      <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8 bg-[var(--section-about)]" data-name="experience" data-file="components/Projects.js">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Professional Experience</span>
            </h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
              8 years of hands-on experience in cybersecurity, digital forensics, and incident response across various organizations.
            </p>
          </div>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="cyber-card group">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--primary-color)] transition-colors">{exp.title}</h3>
                    <p className="text-lg text-[var(--primary-color)] font-medium">{exp.company}</p>
                  </div>
                  <div className="text-[var(--text-secondary)] font-medium">
                    {exp.period}
                  </div>
                </div>
                
                <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">{exp.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-2">Technologies & Tools:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="bg-[var(--primary-color)] text-black px-3 py-1 rounded-lg text-sm font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-2">Key Achievements:</h4>
                  <ul className="space-y-1">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="text-[var(--text-secondary)] flex items-start gap-2">
                        <div className="icon-check text-[var(--accent-color)] text-sm mt-1 flex-shrink-0"></div>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <div className="bg-[var(--secondary-color)] p-8 rounded-2xl border-2 border-[var(--primary-color)]/20">
              <h3 className="text-2xl font-bold mb-4 text-[var(--text-primary)]">More Projects Coming Soon! 🌟</h3>
              <p className="text-lg text-[var(--text-secondary)] max-w-3xl mx-auto">
                I'm always working on new creative projects that bring joy and positive change 💫 Stay tuned for more exciting launches that combine my love for design, community, and meaningful innovation! ✨
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Projects component error:', error);
    return null;
  }
}