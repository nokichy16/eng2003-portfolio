import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Communication Portfolio | Noki Abdul Muiz Chowdhury",
  description:
    "An ENG 2003 portfolio exploring audience, technical research, professional communication, and CFD visualization.",
};

const courseProjects = [
  {
    number: "01",
    title: "CRISPR-Cas9",
    kicker: "Adapting technical communication for different audiences",
    paragraphs: [
      "For this ENG 2003 assignment, I created two handouts explaining CRISPR-Cas9 gene editing from the viewpoint of Jennifer Doudna, one of the technology’s inventors. One handout was written for high-school students, while the other was intended for experts. Both discussed how CRISPR works, its possible applications, its risks, and the importance of responsible use, but I changed the terminology, examples, explanations, and level of detail to match each audience.",
      "I selected this assignment because it clearly demonstrates the importance of adapting communication for different audiences. In the high-school handout, I described CRISPR-Cas9 as “molecular scissors,” explained DNA as the instructions that tell living cells how to function, and compared locating a gene to using a search tool to find one sentence in a large book. The expert handout used technical terminology and described guide RNA, the Cas9 nuclease, double-strand breaks, DNA repair pathways, delivery challenges, and regulatory constraints.",
      "The main challenge was communicating the same information at two levels without making the high-school version inaccurate or the expert version unnecessarily difficult. I consider this one of my stronger examples of audience-focused communication. It taught me that simplifying a technical subject means adjusting language, examples, depth, and presentation while preserving an accurate central message.",
    ],
    skills: ["Audience analysis", "Scientific explanation", "Ethical framing"],
  },
  {
    number: "02",
    title: "Iron-Air Batteries",
    kicker: "Communicating technical research clearly",
    paragraphs: [
      "For this ENG 2003 technical-writing project, I prepared a report titled Iron-Air Batteries for Multi-Day Renewable Energy Storage. The report evaluated how iron-air batteries operate, why they may be useful for storing renewable electricity for several days, and how they compare with lithium-ion batteries for grid-scale applications.",
      "I selected this report because technical reporting is a crucial part of engineering communication. I gathered recent and credible sources, evaluated their strengths and intended audiences, and identified the information that mattered most. The report explained reversible oxidation and reduction of iron, then balanced potential advantages—cheap, abundant materials and multi-day storage—with lower round-trip efficiency, slower response, low energy density, corrosion, and maintenance.",
      "Figures and tables became important communication tools: a process figure explained operation, while a comparison table made differences easier to scan. Peer feedback led me to clarify the operating cycle, expand the limitations, improve citations, and make the lithium-ion comparison more direct. This project pushed me outside my comfort zone because it required independent research, source evaluation, analysis, and revision. It showed me that strong technical writing begins with understanding the subject well enough to decide what to emphasize.",
    ],
    skills: ["Technical research", "Source evaluation", "Report revision"],
  },
  {
    number: "03",
    title: "The STAR Method",
    kicker: "Organizing interview answers under pressure",
    paragraphs: [
      "For this ENG 2003 activity, I practised answering behavioural interview questions using the STAR method: situation, task, action, and result. I selected it because it had an immediate effect outside the classroom. During the course, I used the method in an engineering co-op interview, including for questions I had not specifically prepared for.",
      "Before the activity, I often hesitated when someone asked me a direct question. I understood the experiences I wanted to describe but had difficulty deciding where to begin and which details were important. The tutorials created an open environment where classmates practised, discussed answers, and exchanged feedback. I learned that an effective interview response needs to be clear, concise, relevant, and supported by a specific example.",
      "Speaking without a prepared script pushed me outside my comfort zone. Although the activity is not my most polished written work, it is one of the most meaningful pieces in this portfolio because I applied it in a real engineering interview. My answers became clearer and more structured, while I became more aware of filler words and unfocused details. The experience demonstrates growth in organizing ideas, speaking clearly, responding under pressure, and presenting experience to a professional audience.",
    ],
    skills: ["Verbal structure", "Interview communication", "Peer feedback"],
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header" id="top">
        <div className="header-identity">
          <a className="wordmark" href="#top" aria-label="Back to top">
            Noki Chowdhury
          </a>
          <a
            className="linkedin-link"
            href="https://www.linkedin.com/in/noki-chowdhury-b7aa18315"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn profile ↗
          </a>
        </div>
      </header>

      <nav className="pill-nav" aria-label="Portfolio sections">
        <a href="#showcase">Showcase</a>
        <a href="#flapping-airfoil">CFD project</a>
        <a href="#reflection">Reflection</a>
        <a href="#about">About</a>
      </nav>

      <section className="hero" id="about" aria-labelledby="about-title">
        <div className="hero-copy">
          <p className="eyebrow">Engineering Communication Portfolio</p>
          <h1 id="about-title">About</h1>
          <p className="portfolio-intro">
            This portfolio showcases my engineering communication work, technical interests, and
            computational fluid dynamics projects.
          </p>
          <div className="about-text">
            <p>
              I am a third-year Mechanical Engineering student at York University with interests in
              computational fluid dynamics, fluid mechanics, energy systems, and engineering design. I
              enjoy connecting engineering theory with practical simulations and using visual results to
              understand and communicate physical behaviour.
            </p>
            <p>
              My projects include a hummingbird-inspired flapping-airfoil simulation using OpenFOAM and
              a converging-diverging nozzle simulation with a mesh-independence study. Through these
              projects, I have developed experience with transient CFD, dynamic meshes, simulation setup,
              mesh evaluation, troubleshooting, and interpreting engineering results.
            </p>
          </div>
        </div>
      </section>

      <section className="dark-intro" id="showcase">
        <p className="section-index">01 — Showcase</p>
        <h2>Selected Work</h2>
        <p>
          Three ENG 2003 pieces demonstrate audience adaptation, technical research, and professional
          speaking. A personal CFD project shows how visual evidence can make complex engineering
          results understandable.
        </p>
      </section>

      <div className="project-list">
        {courseProjects.map((project) => (
          <article className="project" key={project.number}>
            <div className="project-heading">
              <p className="project-number">{project.number}</p>
              <div>
                <p className="eyebrow">ENG 2003 showcase</p>
                <h2>{project.title}</h2>
                <p className="project-kicker">{project.kicker}</p>
              </div>
            </div>
            <div className="project-body">
              <div className="skill-list" aria-label={`${project.title} communication skills`}>
                {project.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
              <div className="reading-copy">
                {project.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="cfd-section" id="flapping-airfoil">
        <div className="cfd-heading">
          <p className="project-number">04</p>
          <div>
            <p className="eyebrow">Independent passion project</p>
            <h2>Hummingbird-Inspired Flapping-Airfoil Simulation</h2>
            <p className="project-kicker">Making transient CFD visible and understandable</p>
          </div>
        </div>

        <div className="cfd-overview">
          <div className="reading-copy light-copy">
            <p>
              One of my most interesting personal projects was a hummingbird-inspired flapping-airfoil
              simulation using OpenFOAM. I used a simplified, rigid NACA 6410 airfoil to investigate how
              flapping motion influences airflow and aerodynamic forces. The goal was not to reproduce a
              complete hummingbird wing, but to build a controlled learning model that could reveal the
              unsteady wake.
            </p>
            <p>
              I created a quasi-two-dimensional model with a deforming dynamic mesh. The front of the
              airfoil remained nearly stationary while the rear moved upward and downward, changing the
              airfoil angle. The transient pimpleFoam solver captured how vortices formed, moved, and
              separated when the direction of motion changed.
            </p>
            <p>
              Dynamic-mesh simulations demanded persistence. I learned how mesh deformation, boundary
              conditions, time step, Courant number, and solver settings affect stability. When problems
              occurred, I examined the evidence, consulted documentation, and modified the setup
              gradually. This strengthened my problem solving and independent learning.
            </p>
            <p>
              The project also strengthened my technical communication. Vorticity plots and animations
              show physical behaviour that numerical values cannot communicate alone. Explaining the
              project in a co-op interview taught me to focus on purpose, method, and physical meaning
              instead of overwhelming the audience with solver details.
            </p>
          </div>
          <aside className="cfd-note">
            <p className="eyebrow">What this project demonstrates</p>
            <ul>
              <li>Transient CFD and dynamic-mesh fundamentals</li>
              <li>Structured troubleshooting and persistence</li>
              <li>Visual explanation of engineering results</li>
              <li>Awareness of model assumptions and limitations</li>
            </ul>
          </aside>
        </div>

        <div className="media-grid">
          <figure className="media-card media-wide">
            <img src="./assets/04_naca6410_domain_mesh.png" alt="NACA 6410 airfoil and computational mesh" />
            <figcaption>
              <strong>Computational domain and mesh.</strong> The simplified NACA 6410 airfoil sits inside
              a quasi-two-dimensional domain refined near the moving surface and wake.
            </figcaption>
          </figure>

          <figure className="media-card">
            <video controls muted loop playsInline preload="metadata">
              <source src="./assets/05_airfoil_motion_velocity_animation.mp4" type="video/mp4" />
              Your browser does not support embedded MP4 video.
            </video>
            <figcaption>
              <strong>Airfoil motion and velocity.</strong> The animation shows the prescribed trailing-edge
              movement and the changing flow speed around the airfoil during a flapping cycle.
            </figcaption>
          </figure>

          <figure className="media-card">
            <video controls muted loop playsInline preload="metadata">
              <source src="./assets/06_vorticity_wake_animation.mp4" type="video/mp4" />
              Your browser does not support embedded MP4 video.
            </video>
            <figcaption>
              <strong>Changing vorticity and wake.</strong> Alternating regions of rotation develop, detach,
              and travel downstream as the motion reverses.
            </figcaption>
          </figure>

          <figure className="media-card">
            <img src="./assets/07_vorticity_contour_mid_cycle.png" alt="Vorticity contour at mid-cycle" />
            <figcaption>
              <strong>Mid-cycle vorticity.</strong> A still frame highlights concentrated rotation near the
              airfoil and the emerging wake at an important point in the motion.
            </figcaption>
          </figure>

          <figure className="media-card">
            <img src="./assets/08_vorticity_contour_later_cycle.png" alt="Vorticity contour later in the flapping cycle" />
            <figcaption>
              <strong>Later-cycle vorticity.</strong> The wake has moved downstream while new rotational
              structures form near the airfoil after the motion changes direction.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="reflection-section" id="reflection">
        <div className="reflection-title">
          <p className="section-index">02 — Reflection</p>
          <h2>Course Reflection</h2>
        </div>

        <article className="reflection-card">
          <div className="reflection-label">
            <span>A</span>
            <h3>My ENG 2003 experience</h3>
          </div>
          <div className="reading-copy">
            <p>
              My overall experience in ENG 2003 changed how I understand communication in engineering.
              Before taking the course, I believed technical knowledge was the main skill needed in an
              engineering workplace. Although technical ability is essential, I learned that engineers
              must also communicate their ideas clearly so coworkers, clients, and other audiences can
              understand and act on them. A strong technical solution may not be effective if its purpose,
              process, and results are not communicated properly.
            </p>
            <p>
              One of the most useful topics was tone and body language. Communication does not depend only
              on words. Facial expressions, posture, tone of voice, and the way a person responds affect how
              a message is received. This connects to the axiom that it is impossible not to communicate:
              even silence and behaviour can send a message. I also learned that communication affects
              relationships. Identical technical information can create different reactions depending on
              whether it is delivered respectfully, confidently, or dismissively.
            </p>
            <p>
              The interview unit was the topic I found most interesting because I could apply it immediately
              to an engineering co-op interview. The STAR method helped me organize my experience into a
              focused explanation. Tutorials were equally important: classmates shared different
              perspectives, responded to one another, and showed the importance of listening and adjusting
              an explanation to the audience.
            </p>
            <p>
              The course was broader than I expected. I expected mostly technical reports and presentations,
              but I also learned about interpersonal communication, interviews, professional relationships,
              and nonverbal messages. ENG 2003 helped me understand why engineering communication should be
              clear, concise, complete, coherent, correct, concrete, and courteous.
            </p>
          </div>
        </article>

        <article className="reflection-card">
          <div className="reflection-label">
            <span>B</span>
            <h3>Personal growth and development</h3>
          </div>
          <div className="reading-copy">
            <p>
              Before ENG 2003, I often found it difficult to organize my thoughts when responding to direct
              questions, especially when I had not prepared. I sometimes understood what I wanted to say but
              could not communicate it in a clear, structured way. Through course activities, I became more
              aware of hesitation, filler words, and unfocused details and began improving them.
            </p>
            <p>
              A job interview during the course provided a concrete test. The STAR method gave me a reliable
              route from situation and task to action and result. When an unexpected question arrived, I
              could identify a relevant experience and explain it logically. With practice, my verbal
              responses became clearer and better organized under pressure.
            </p>
            <p>
              Tutorials also contributed to my improvement by creating a space where participants could
              practise without being afraid of mistakes. Reflection and peer feedback showed me that
              communication is a continuous process involving both speaker and listener. This connects to
              the axiom that every message carries both content and relationship: the way feedback is
              delivered affects whether another person can accept and learn from it.
            </p>
            <p>
              I still need to strengthen my writing, interview communication, and public speaking. I
              sometimes need more time to organize my thoughts and communicate them concisely. In future
              engineering courses and professional practice, I will apply the 7 C’s to make reports clear,
              correct, coherent, concrete, concise, complete, and courteous. I will also continue practising
              structured interview responses and speaking in front of others so I can explain technical
              information more effectively to coworkers, clients, and public audiences.
            </p>
          </div>
        </article>
      </section>

      <footer id="contact">
        <div>
          <p className="eyebrow">Engineering communication portfolio</p>
          <h2>Noki Abdul Muiz Chowdhury</h2>
          <p>Emerging engineer · technical communicator · CFD learner</p>
        </div>
        <div className="footer-links">
          <a href="#top">Back to top ↑</a>
          <a
            href="https://www.linkedin.com/in/noki-chowdhury-b7aa18315"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn profile ↗
          </a>
        </div>
      </footer>
    </main>
  );
}
