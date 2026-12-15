import EmailButton from "@/components/EmailButton";

const projects = [1, 2, 3];

const skills = ["JavaScript", "React", "Next.js", "Node.js", "HTML & CSS", "Git"];

export default function Home() {
  return (
    <>
      <section id="home" className="hero">
        <div>
          <p className="eyebrow">&lt; Hello, I&rsquo;m /&gt;</p>
          <h1>Rogille Acogido</h1>
          <p className="tagline">
            Student and aspiring web developer building clean, simple and
            useful things for the web.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn">View My Work</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>

        <aside className="profile-card">
          <div className="avatar">R</div>
          <h3>Rogille Acogido</h3>
          <p className="profile-role">Student &amp; Web Developer</p>
          <ul className="facts">
            <li><span>Age</span><strong>19</strong></li>
            <li><span>School</span><strong>Holy Cross Of Davao</strong></li>
            <li><span>Course</span><strong>BSIT</strong></li>
          </ul>
        </aside>
      </section>

      <section id="about" className="section">
        <span className="section-label">01 / About</span>
        <h2>About Me</h2>
        <p className="about-text">
          Hi, I&rsquo;m Rogille Acogido, a 19-year-old student at Holy Cross Of
          Davao, currently taking up BSIT. I&rsquo;m passionate about learning
          new things and building simple, useful projects for the web.
        </p>
        <ul className="skills">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section id="projects" className="section">
        <span className="section-label">02 / Projects</span>
        <h2>My Projects</h2>
        <div className="grid">
          {projects.map((n) => (
            <article key={n} className="card coming-soon">
              <span className="card-num">0{n}</span>
              <h3>Coming Soon</h3>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <div className="contact-card">
          <span className="section-label">03 / Contact</span>
          <h2>Get In Touch</h2>
          <p>Have a project in mind or just want to say hi? My inbox is open.</p>
          <EmailButton />
          <div className="socials">
            <a href="https://github.com/rogilleadrianacogido-coder" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </section>
    </>
  );
}