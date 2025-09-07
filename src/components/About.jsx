import React from "react";

export default function About() {
  const skills = [
    "CSS",
    "HTML",
    "JavaScript",
    "Express.js",
    "React.js",
    "PHP",
    "Laravel",
    "GIT & GitHub",
    "REST APIs",
  ];

  return (
    <section id="about" className="min-h-screen py-10 bg-section">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4 pt-20 text-ink">About Me</h2>
        <span className="block w-16 h-1 bg-ink mx-auto mb-4"></span>
        <p className="text-ink/70">
          I am a web developer with a passion for creating beautiful and
          functional user experiences. My journey in web development started a
          few years ago, and I have been continuously learning and growing ever
          since.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-ink">Get to know me</h3>

            <p className="text-ink/80 mb-4 max-w-prose leading-relaxed">
              I'm a <strong>frontend-focused web developer</strong> who builds responsive, performant, and user-friendly web applications. I enjoy collaborating with designers and backend engineers to ship polished, production-ready features. See some examples in the <a href="#projects" className="text-primary underline">Projects</a> section.
            </p>

            <p className="text-ink/80 mb-6 max-w-prose leading-relaxed">
              I also share practical tips and tutorials about modern web development to help the developer community. Connect with me on <a href="#" className="text-primary underline">LinkedIn</a> or follow on <a href="#" className="text-primary underline">Instagram</a>.
            </p>

            <p className="text-ink/80 mb-6 max-w-prose leading-relaxed">
              I'm open to new opportunities, freelance work, and collaborations. If you have a project or role that matches my skills, I'd love to hear about it.
            </p>

            <a
              href="#contact"
              className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold uppercase tracking-wide px-8 py-3 rounded-lg shadow-md transition"
              aria-label="Contact me"
            >
              Contact Me
            </a>
          </div>

          <div>
    <h3 className="text-2xl font-bold mb-6 text-ink">My Skills</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
      className="chip px-4 py-2 text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
