
import Link from "next/link";

const projects = [
  {
    number: "01",
    category: "RESEARCH · DEEP LEARNING",
    title: "Deepfake Detection",
    description:
      "Investigating class imbalance in deepfake detection using a baseline ResNet-50 architecture. Developed an enhanced ensemble approach combining a general-purpose model with a specialist model sensitive to non-deepfake images, alongside threshold optimisation for balanced performance.",
    tags: ["Python", "PyTorch", "ResNet-50", "Computer Vision"],
    link: "/blog",
  },
  {
    number: "02",
    category: "RESEARCH · TRANSFORMERS",
    title: "Gas Transformer / Electronic Nose",
    description:
      "Researching MOS gas sensors and neural networks to identify gas mixtures and estimate their concentrations from sensor signals. Exploring transformer-based approaches for an electronic nose.",
    tags: ["Python", "Neural Networks", "Transformers", "Research"],
  },
  {
    number: "03",
    category: "ROBOTICS · EMBEDDED AI",
    title: "Computer Vision Robot Car",
    description:
      "Building a small robotic platform that combines computer vision with embedded electronics to make a physical system respond to its environment.",
    tags: ["OpenCV", "ESP32", "Arduino", "Robotics"],
  },
  {
    number: "04",
    category: "COMPUTER VISION · HARDWARE",
    title: "Gesture Controlled LED",
    description:
      "A computer vision project where hand gestures detected through MediaPipe and OpenCV are used to control a physical LED.",
    tags: ["OpenCV", "MediaPipe", "Arduino"],
    video: true,
  },
  {
    number: "05",
    category: "COMPUTER VISION",
    title: "Hand Detection",
    description:
      "Real-time hand landmark detection and finger tracking using MediaPipe and OpenCV, exploring the fundamentals behind vision-based interaction.",
    tags: ["Python", "OpenCV", "MediaPipe"],
  },
];

export default function Home() {
  return (
    <main className="site-container">

      {/* Navigation */}

      <nav className="nav">
        <Link href="/" className="nav-logo">
          KB.
        </Link>

        <div className="nav-links">
          <Link href="#about">About</Link>
          <Link href="#work">Work</Link>
          <Link href="#learning">Learning</Link>
          <Link href="/blog">Blog</Link>
          <a href="https://github.com/KB162" target="_blank"
             rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
      </nav>

      {/* Hero */}

      <section className="hero">
        <p className="eyebrow">
          COMPUTER SCIENCE · AI · COMPUTER VISION · ROBOTICS
        </p>

        <h1>
          Kalyani
          <br />
          Bharadwaj<span className="dot">.</span>
        </h1>

        <p className="hero-subtitle">
          Building intelligent systems that connect software with the real
          world.
        </p>

        <p className="hero-description">
          I&apos;m a Computer Science Engineering student at IIIT Pune
          exploring Computer Vision, Deep Learning, Robotics, and Embedded AI.
          I use this space to document what I build, what I learn, and what I
          discover through research.
        </p>

        <div className="hero-links">
          <Link href="/blog" className="primary-link">
            Read my blog →
          </Link>

          <a href="https://github.com/KB162"
             target="_blank"
             rel="noopener noreferrer">
            GitHub ↗
          </a>

          <span>Resume — coming soon</span>
        </div>
      </section>

      {/* About */}

      <section className="section" id="about">
        <div className="section-heading">
          <span>01 / ABOUT</span>
          <span>A little about me</span>
        </div>

        <div className="about-content">
          <h2>Curious about intelligent systems.</h2>

          <p>
            I enjoy understanding how things work from the fundamentals
            and then turning that understanding into something that
            actually runs.
          </p>

          <p>
            My interests currently span Computer Vision, Deep Learning,
            electronics, robotics, and machine learning. I&apos;m particularly
            interested in systems where an AI model can interact with the
            physical world through sensors, cameras, and embedded hardware.
          </p>
        </div>
      </section>

      {/* Selected Work */}

      <section className="section" id="work">
        <div className="section-heading">
          <span>02 / SELECTED WORK</span>
          <span>Things I&apos;m building</span>
        </div>

        <div className="projects">
          {projects.map((project) => (
            <article className="project" key={project.number}>
              <span className="project-number">
                {project.number}
              </span>

              <div className="project-content">
                <p className="project-category">
                  {project.category}
                </p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {project.video && (
                  <video
                    className="project-video"
                    src="/videos/gesture-controlled-led.mp4"
                    controls
                    muted
                    playsInline
                  />
                )}

                {project.link && (
                  <Link href={project.link} className="text-link">
                    Follow the learning journey →
                  </Link>
                )}
              </div>

              <span className="project-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* Learning */}

      <section className="section" id="learning">
        <div className="section-heading">
          <span>03 / LEARNING IN PUBLIC</span>
          <span>Understanding the fundamentals</span>
        </div>

        <div className="writing-content">
          <h2>Learning by building.</h2>

          <p>
            I&apos;m working through Stanford&apos;s CS231n Computer Vision
            course and implementing concepts rather than only studying
            them theoretically.
          </p>

          <p>
            From neural networks and backpropagation to optimisation and
            convolutional networks, I&apos;m trying to understand the
            mathematics and code behind modern computer vision systems.
          </p>

          <Link href="/blog" className="text-link">
            Explore my notes →
          </Link>
        </div>
      </section>

      {/* Research */}

      <section className="section">
        <div className="section-heading">
          <span>04 / RESEARCH</span>
          <span>From sensors to intelligence</span>
        </div>

        <div className="writing-content">
          <h2>Turning signals into information.</h2>

          <p>
            I&apos;m currently exploring gas sensing using MOS sensors
            and neural networks as part of research at IIIT Pune.
            The broader goal is to understand how raw sensor signals
            can be transformed into useful information about the gases
            present and their concentrations.
          </p>

          <div className="research-note">
            <strong>Current question</strong>

            <p>
              How can we build an electronic nose that can generalise
              from raw sensor signals to unseen gas mixtures?
            </p>
            <Link href="/blog/ElectronicNose" className="text-link">
            Research-
          </Link>

          </div>
        </div>
      </section>

      {/* Toolbox */}

      <section className="section">
        <div className="section-heading">
          <span>05 / TOOLBOX</span>
          <span>Technologies and tools</span>
        </div>

        <div className="skills">
          <div>
            <h3>Languages</h3>
            <p>Python · C · C++ · SQL</p>
          </div>

          <div>
            <h3>AI / Vision</h3>
            <p>PyTorch · NumPy · OpenCV · MediaPipe</p>
          </div>

          <div>
            <h3>Hardware</h3>
            <p>Arduino · ESP32 · Sensors · Electronics</p>
          </div>

          <div>
            <h3>Development</h3>
            <p>Git · GitHub · FastAPI · PostgreSQL · Next.js</p>
          </div>
        </div>
      </section>

      {/* Beyond Engineering */}

      <section className="section">
        <div className="section-heading">
          <span>06 / BEYOND ENGINEERING</span>
          <span>Other interests</span>
        </div>

        <div className="writing-content">
          <h2>Curiosity doesn&apos;t stop at code.</h2>

          <ul className="simple-list">
            <li>Reading research papers and technical books.</li>
            <li>Learning through open courses and hands-on experiments.</li>
            <li>
              Exploring skincare and lip-care formulation as a creative
              product-design interest.
            </li>
            <li>
              Exploring creativity, design and different ways of thinking.
            </li>
          </ul>
        </div>
      </section>

      {/* Footer */}

      <footer className="footer">
        <span>© 2026 Kalyani Bharadwaj</span>

        <div className="footer-links">
          <Link href="/blog">Blog</Link>

          <a href="https://github.com/KB162"
             target="_blank"
             rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>

        <span>Built while learning.</span>
      </footer>

    </main>
  );
}
