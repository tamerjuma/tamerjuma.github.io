
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#111019">
  <meta name="description" content="Tamer Jomaa — Full-Stack Developer, AI & Technology Enthusiast, and SEO Specialist based in Gaza, Palestine.">
  <meta name="author" content="Tamer Jomaa">
  <title>Tamer Jomaa | Full-Stack Developer & Technology Specialist</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">

  <style>
    :root {
      --bg: #111019;
      --surface: #191724;
      --surface-2: #211e2d;
      --text: #f5f2fa;
      --muted: #a9a3b6;
      --purple: #a78bfa;
      --purple-dark: #7956d8;
      --gold: #d6b879;
      --border: rgba(255,255,255,.09);
      --max: 1120px;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; scroll-padding-top: 90px; }
    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'DM Sans', sans-serif;
      line-height: 1.7;
      overflow-x: hidden;
    }

    a { color: inherit; text-decoration: none; }
    button { font: inherit; }
    .container { width: min(var(--max), calc(100% - 44px)); margin: auto; }
    .accent { color: var(--purple); }
    .gold { color: var(--gold); }

    .navbar {
      position: fixed;
      z-index: 100;
      inset: 0 0 auto;
      background: rgba(17,16,25,.88);
      backdrop-filter: blur(18px);
      border-bottom: 1px solid var(--border);
    }

    .nav-inner {
      min-height: 76px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 25px;
    }

    .logo {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 23px;
      font-weight: 700;
      letter-spacing: -1px;
    }
    .logo span { color: var(--purple); }

    .nav-links { display: flex; gap: 28px; align-items: center; }
    .nav-links a {
      font-size: 13px;
      color: var(--muted);
      transition: .2s;
    }
    .nav-links a:hover { color: var(--purple); }

    .nav-cta {
      border: 1px solid rgba(167,139,250,.5);
      border-radius: 8px;
      padding: 9px 17px;
      color: var(--purple);
      font-size: 13px;
      font-weight: 700;
    }

    .menu-btn {
      display: none;
      background: none;
      color: white;
      border: 0;
      font-size: 25px;
      cursor: pointer;
    }

    .hero {
      min-height: 740px;
      display: flex;
      align-items: center;
      padding: 140px 0 90px;
      position: relative;
      overflow: hidden;
    }

    .hero::before {
      content: "";
      position: absolute;
      width: 500px;
      height: 500px;
      right: -150px;
      top: 80px;
      background: radial-gradient(circle, rgba(121,86,216,.19), transparent 68%);
      pointer-events: none;
    }

    .hero-grid {
      display: grid;
      grid-template-columns: 1.3fr .7fr;
      align-items: center;
      gap: 65px;
    }

    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      color: var(--gold);
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 23px;
    }

    .eyebrow::before {
      content: "";
      width: 24px;
      height: 1px;
      background: var(--gold);
    }

    h1 {
      font-family: 'Space Grotesk', sans-serif;
      font-size: clamp(46px, 6.5vw, 76px);
      line-height: 1.08;
      letter-spacing: -3.5px;
      margin-bottom: 24px;
    }

    .hero-description {
      max-width: 630px;
      color: var(--muted);
      font-size: 17px;
      margin-bottom: 34px;
    }

    .hero-actions { display: flex; flex-wrap: wrap; gap: 14px; }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 13px 22px;
      border-radius: 8px;
      font-weight: 700;
      font-size: 14px;
      transition: .25s;
    }

    .btn-primary {
      color: #171320;
      background: var(--purple);
    }
    .btn-primary:hover {
      background: #b9a4ff;
      transform: translateY(-3px);
    }

    .btn-outline {
      border: 1px solid var(--border);
      color: var(--text);
    }
    .btn-outline:hover {
      border-color: var(--gold);
      color: var(--gold);
    }

    .hero-meta {
      display: flex;
      gap: 24px;
      flex-wrap: wrap;
      margin-top: 42px;
      color: var(--muted);
      font-size: 13px;
    }
    .hero-meta span { display: flex; align-items: center; gap: 8px; }

    .profile-wrap {
      display: flex;
      justify-content: center;
      position: relative;
    }

    .profile-frame {
      width: min(330px, 100%);
      aspect-ratio: 1;
      border-radius: 28px;
      padding: 10px;
      background: linear-gradient(145deg, rgba(167,139,250,.7), rgba(214,184,121,.3), transparent);
      transform: rotate(3deg);
      box-shadow: 0 30px 100px rgba(0,0,0,.3);
    }

    .profile-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 21px;
      background: var(--surface);
      transform: rotate(-3deg);
    }

    .profile-note {
      position: absolute;
      bottom: 20px;
      left: -5px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 12px 17px;
      font-size: 12px;
      box-shadow: 0 10px 35px rgba(0,0,0,.3);
    }
    .profile-note strong { display: block; color: var(--gold); font-size: 14px; }

    section { padding: 100px 0; }
    .section-heading { margin-bottom: 48px; }
    .section-label {
      color: var(--gold);
      text-transform: uppercase;
      letter-spacing: 2px;
      font-size: 11px;
      font-weight: 800;
      margin-bottom: 12px;
    }
    h2 {
      font-family: 'Space Grotesk', sans-serif;
      font-size: clamp(32px, 4vw, 46px);
      line-height: 1.2;
      letter-spacing: -1.5px;
    }
    .section-subtitle {
      color: var(--muted);
      margin-top: 14px;
      max-width: 650px;
    }

    .about { background: #15131e; }
    .about-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: start;
    }
    .about-copy p { color: var(--muted); margin-bottom: 18px; }
    .about-copy strong { color: var(--text); }

    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }
    .info-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 20px;
    }
    .info-card small {
      display: block;
      color: var(--muted);
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 7px;
    }
    .info-card strong { font-size: 14px; overflow-wrap: anywhere; }

    .skills-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
    }
    .skill-card {
      padding: 28px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 13px;
      transition: .25s;
    }
    .skill-card:hover {
      transform: translateY(-5px);
      border-color: rgba(167,139,250,.45);
    }
    .skill-icon {
      width: 44px;
      height: 44px;
      border-radius: 11px;
      display: grid;
      place-items: center;
      background: rgba(167,139,250,.12);
      color: var(--purple);
      font-size: 21px;
      margin-bottom: 20px;
    }
    .skill-card h3 { font-size: 17px; margin-bottom: 10px; }
    .skill-card p { color: var(--muted); font-size: 13px; }

    .projects { background: #15131e; }
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }
    .project-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      overflow: hidden;
      transition: .25s;
    }
    .project-card:hover {
      transform: translateY(-5px);
      border-color: rgba(214,184,121,.4);
    }
    .project-top {
      min-height: 145px;
      padding: 26px;
      display: flex;
      align-items: flex-end;
      background:
        radial-gradient(circle at 80% 20%, rgba(167,139,250,.22), transparent 45%),
        linear-gradient(135deg, #282239, #191724);
    }
    .project-symbol {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 34px;
      font-weight: 700;
      color: var(--gold);
    }
    .project-content { padding: 25px; }
    .project-content h3 { font-size: 20px; margin-bottom: 10px; }
    .project-content p { color: var(--muted); font-size: 14px; margin-bottom: 19px; }
    .tags { display: flex; flex-wrap: wrap; gap: 8px; }
    .tag {
      font-size: 11px;
      padding: 5px 10px;
      border-radius: 5px;
      color: #c7b8f4;
      background: rgba(167,139,250,.1);
      border: 1px solid rgba(167,139,250,.12);
    }

    .timeline { max-width: 800px; }
    .timeline-item {
      position: relative;
      padding: 0 0 38px 30px;
      border-left: 1px solid rgba(167,139,250,.35);
    }
    .timeline-item:last-child { border-left-color: transparent; }
    .timeline-item::before {
      content: "";
      position: absolute;
      left: -5px;
      top: 7px;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--purple);
      box-shadow: 0 0 15px rgba(167,139,250,.5);
    }
    .timeline-date {
      color: var(--gold);
      font-size: 12px;
      font-weight: 700;
      margin-bottom: 8px;
    }
    .timeline-item h3 { font-size: 19px; margin-bottom: 5px; }
    .timeline-place { color: var(--purple); font-size: 13px; margin-bottom: 10px; }
    .timeline-item p { color: var(--muted); font-size: 14px; }

    .education-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }
    .education-card {
      background: var(--surface);
      border: 1px solid var(--border);
      padding: 24px;
      border-radius: 12px;
    }
    .education-card .year { color: var(--gold); font-size: 12px; font-weight: 700; }
    .education-card h3 { font-size: 17px; margin: 9px 0 5px; }
    .education-card p { color: var(--muted); font-size: 13px; }

    .contact { background: #15131e; }
    .contact-box {
      padding: 55px;
      border: 1px solid rgba(167,139,250,.2);
      border-radius: 18px;
      background: radial-gradient(circle at 90% 0%, rgba(121,86,216,.15), transparent 45%), var(--surface);
      text-align: center;
    }
    .contact-box h2 { margin-bottom: 16px; }
    .contact-box p {
      color: var(--muted);
      max-width: 570px;
      margin: 0 auto 28px;
    }
    .social-links {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 25px;
    }
    .social-links a {
      color: var(--muted);
      font-size: 13px;
      border: 1px solid var(--border);
      padding: 9px 15px;
      border-radius: 7px;
      transition: .2s;
    }
    .social-links a:hover { color: var(--gold); border-color: var(--gold); }

    footer {
      padding: 27px 0;
      border-top: 1px solid var(--border);
      color: var(--muted);
      font-size: 12px;
    }
    .footer-inner {
      display: flex;
      justify-content: space-between;
      gap: 15px;
      flex-wrap: wrap;
    }
    .back-top { color: var(--purple); }

    @media (max-width: 850px) {
      .hero-grid { grid-template-columns: 1fr; }
      .profile-wrap { grid-row: 1; justify-content: flex-start; margin-bottom: 10px; }
      .profile-frame { width: 210px; }
      .profile-note { left: 160px; }
      .about-grid { grid-template-columns: 1fr; gap: 30px; }
      .skills-grid { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 650px) {
      .container { width: min(100% - 32px, var(--max)); }
      .menu-btn { display: block; }
      .nav-cta { display: none; }
      .nav-links {
        display: none;
        position: absolute;
        top: 76px;
        left: 0;
        right: 0;
        background: #191724;
        padding: 20px;
        border-bottom: 1px solid var(--border);
        flex-direction: column;
        align-items: flex-start;
        gap: 17px;
      }
      .nav-links.open { display: flex; }
      .hero { min-height: auto; padding: 125px 0 75px; }
      h1 { letter-spacing: -2px; }
      .hero-description { font-size: 15px; }
      section { padding: 75px 0; }
      .skills-grid, .projects-grid, .education-grid { grid-template-columns: 1fr; }
      .info-grid { gap: 9px; }
      .info-card { padding: 14px; }
      .contact-box { padding: 35px 20px; }
      .profile-frame { width: 175px; }
      .profile-note { left: 130px; bottom: 10px; }
    }

    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
      *, *::before, *::after { transition-duration: .01ms !important; }
    }
  </style>
</head>

<body>
  <header class="navbar">
    <div class="container nav-inner">
      <a class="logo" href="#home">TJ<span>.</span></a>

      <nav class="nav-links" id="navLinks">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#expertise">Expertise</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
      </nav>

      <a class="nav-cta" href="#contact">Let's Talk ↗</a>
      <button class="menu-btn" id="menuBtn" aria-label="Toggle navigation" aria-expanded="false">☰</button>
    </div>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="container hero-grid">
        <div class="hero-content">
          <div class="eyebrow">Developer · Creator · Problem Solver</div>
          <h1>Building Digital<br>Solutions with<br><span class="accent">Purpose.</span></h1>

          <p class="hero-description">
            I'm Tamer Jomaa, a Full-Stack Developer and technology enthusiast
            passionate about building meaningful digital products, exploring
            AI-powered solutions, and turning complex ideas into practical experiences.
          </p>

          <div class="hero-actions">
            <a href="#projects" class="btn btn-primary">Explore My Work ↗</a>
            <a href="#contact" class="btn btn-outline">Get In Touch</a>
          </div>

          <div class="hero-meta">
            <span>⌖ Gaza, Palestine</span>
            <span>✦ Open to Opportunities</span>
          </div>
        </div>

        <div class="profile-wrap">
          <div class="profile-frame">
            <img
              src="https://avatars.githubusercontent.com/u/30762258?v=4"
              alt="Tamer Jomaa profile"
              onerror="this.style.display='none'"
            >
          </div>
          <div class="profile-note">
            <strong>Technology & Innovation</strong>
            Turning ideas into solutions
          </div>
        </div>
      </div>
    </section>

    <section class="about" id="about">
      <div class="container">
        <div class="section-heading">
          <div class="section-label">About Me</div>
          <h2>A Developer Driven by<br><span class="accent">Curiosity & Impact.</span></h2>
        </div>

        <div class="about-grid">
          <div class="about-copy">
            <p>
              I am a Palestinian developer with a background in Computer
              Information Systems and hands-on experience across software
              development, technical support, networking, and digital solutions.
            </p>
            <p>
              My work combines practical engineering with a passion for
              learning. I enjoy building applications, improving workflows,
              experimenting with artificial intelligence, and creating
              technology that solves real-world problems.
            </p>
            <p>
              From developing desktop applications and educational games to
              working with web technologies and SEO, I believe that
              <strong>technology should make life simpler, smarter, and more accessible.</strong>
            </p>
          </div>

          <div class="info-grid">
            <div class="info-card">
              <small>Name</small>
              <strong>Tamer Jomaa</strong>
            </div>
            <div class="info-card">
              <small>Location</small>
              <strong>Gaza, Palestine</strong>
            </div>
            <div class="info-card">
              <small>Specialization</small>
              <strong>Full-Stack Development</strong>
            </div>
            <div class="info-card">
              <small>Interests</small>
              <strong>AI, Software & Innovation</strong>
            </div>
            <div class="info-card">
              <small>Email</small>
              <strong>prisoft@live.com</strong>
            </div>
            <div class="info-card">
              <small>Current Focus</small>
              <strong>Building & Learning</strong>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="expertise">
      <div class="container">
        <div class="section-heading">
          <div class="section-label">What I Do</div>
          <h2>Areas of <span class="accent">Expertise.</span></h2>
          <p class="section-subtitle">
            A multidisciplinary skill set connecting software, technology,
            infrastructure, and digital growth.
          </p>
        </div>

        <div class="skills-grid">
          <article class="skill-card">
            <div class="skill-icon">⌘</div>
            <h3>Full-Stack Development</h3>
            <p>Building web applications, backend services, databases, and practical digital platforms.</p>
          </article>

          <article class="skill-card">
            <div class="skill-icon">◈</div>
            <h3>AI & Machine Learning</h3>
            <p>Exploring AI-powered applications, intelligent tools, and machine learning solutions.</p>
          </article>

          <article class="skill-card">
            <div class="skill-icon">▣</div>
            <h3>Desktop Applications</h3>
            <p>Developing useful desktop software and productivity tools with Python and modern frameworks.</p>
          </article>

          <article class="skill-card">
            <div class="skill-icon">⌁</div>
            <h3>Networking & IT Support</h3>
            <p>Network troubleshooting, routers, switches, wireless infrastructure, and technical support.</p>
          </article>

          <article class="skill-card">
            <div class="skill-icon">↗</div>
            <h3>SEO & Digital Growth</h3>
            <p>Search engine optimization, website visibility, technical SEO, and digital strategy.</p>
          </article>

          <article class="skill-card">
            <div class="skill-icon">✧</div>
            <h3>Problem Solving</h3>
            <p>Analyzing real-world challenges and transforming ideas into reliable digital solutions.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="projects" id="projects">
      <div class="container">
        <div class="section-heading">
          <div class="section-label">Selected Work</div>
          <h2>Projects & <span class="accent">Initiatives.</span></h2>
          <p class="section-subtitle">
            A selection of software projects and digital initiatives I have
            worked on or contributed to.
          </p>
        </div>

        <div class="projects-grid">
          <article class="project-card">
            <div class="project-top">
              <div class="project-symbol">RAHAL.</div>
            </div>
            <div class="project-content">
              <h3>Rahal — Educational Adventure Game</h3>
              <p>
                An educational adventure game built with Godot, combining
                interactive gameplay, cultural discovery, puzzles, and
                obstacle challenges in an engaging experience.
              </p>
              <div class="tags">
                <span class="tag">Godot</span>
                <span class="tag">GDScript</span>
                <span class="tag">Game Development</span>
                <span class="tag">Mobile</span>
              </div>
            </div>
          </article>

          <article class="project-card">
            <div class="project-top">
              <div class="project-symbol">PRISOFT HUB.</div>
            </div>
            <div class="project-content">
              <h3>PRISOFT Hub</h3>
              <p>
                A desktop workspace management and point-of-sale application
                designed to simplify customer management, service sessions,
                billing, and daily operations.
              </p>
              <div class="tags">
                <span class="tag">Python</span>
                <span class="tag">PySide6</span>
                <span class="tag">SQLite</span>
                <span class="tag">POS</span>
              </div>
            </div>
          </article>

          <article class="project-card">
            <div class="project-top">
              <div class="project-symbol">AIR AWARE.</div>
            </div>
            <div class="project-content">
              <h3>AirAware</h3>
              <p>
                An AI and machine-learning initiative focused on environmental
                awareness and exploring technology-driven approaches to
                understanding air quality.
              </p>
              <div class="tags">
                <span class="tag">AI</span>
                <span class="tag">Machine Learning</span>
                <span class="tag">Environment</span>
              </div>
            </div>
          </article>

          <article class="project-card">
            <div class="project-top">
              <div class="project-symbol">STARS.</div>
            </div>
            <div class="project-content">
              <h3>Stars of Hope ERP</h3>
              <p>
                Contributing to digital systems and ERP-oriented workflows
                supporting organizational operations and information management.
              </p>
              <div class="tags">
                <span class="tag">ERP</span>
                <span class="tag">Web Development</span>
                <span class="tag">Database</span>
              </div>
            </div>
          </article>

          <article class="project-card">
            <div class="project-top">
              <div class="project-symbol">SUDAD.</div>
            </div>
            <div class="project-content">
              <h3>Sudad Cashier</h3>
              <p>
                A cashier and sales-management solution designed to support
                everyday business transactions and simplify operational tasks.
              </p>
              <div class="tags">
                <span class="tag">Software Development</span>
                <span class="tag">POS</span>
                <span class="tag">Business Tools</span>
              </div>
            </div>
          </article>

          <article class="project-card">
            <div class="project-top">
              <div class="project-symbol">DIGITAL.</div>
            </div>
            <div class="project-content">
              <h3>Digital & Community Initiatives</h3>
              <p>
                Participation in technology-driven initiatives and projects
                supporting digital transformation, community engagement,
                and practical problem solving.
              </p>
              <div class="tags">
                <span class="tag">Technology</span>
                <span class="tag">Community</span>
                <span class="tag">Digital Solutions</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="experience">
      <div class="container">
        <div class="section-heading">
          <div class="section-label">Career Journey</div>
          <h2>Professional <span class="accent">Experience.</span></h2>
        </div>

        <div class="timeline">
          <article class="timeline-item">
            <div class="timeline-date">2015 — 2020</div>
            <h3>Technical Support & Network Technician</h3>
            <div class="timeline-place">Mada Internet Company</div>
            <p>
              Provided technical support and network maintenance, including
              router configuration, switches, access points, servers,
              fiber-optic infrastructure, ISP troubleshooting, and network monitoring.
            </p>
          </article>

          <article class="timeline-item">
            <div class="timeline-date">2020 — Present</div>
            <h3>Full-Stack Developer & Independent Projects</h3>
            <div class="timeline-place">Independent Development</div>
            <p>
              Designing and developing web and desktop applications,
              experimenting with AI and machine learning, building digital
              products, and working on software solutions for different needs.
            </p>
          </article>

          <article class="timeline-item">
            <div class="timeline-date">Community & Operational Support</div>
            <h3>Data Registration & Reporting Support</h3>
            <div class="timeline-place">Humanitarian & Community Operations</div>
            <p>
              Supported operational data collection and registration activities,
              including newly displaced people registration, daily reporting
              to management, and statistical support for Rafah operations.
            </p>
          </article>
        </div>
      </div>
    </section>

    <section id="education">
      <div class="container">
        <div class="section-heading">
          <div class="section-label">Academic Background</div>
          <h2>Education & <span class="accent">Learning.</span></h2>
        </div>

        <div class="education-grid">
          <article class="education-card">
            <div class="year">2010 — 2014</div>
            <h3>Bachelor's Degree in Computer Information Systems</h3>
            <p>Al-Quds Open University</p>
          </article>

          <article class="education-card">
            <div class="year">2020 — 2022</div>
            <h3>Diploma in Educational Qualification</h3>
            <p>Al-Quds Open University</p>
          </article>

          <article class="education-card">
            <div class="year">2021 — 2022</div>
            <h3>SEO Professional Course</h3>
            <p>BTI — Islamic University</p>
          </article>

          <article class="education-card">
            <div class="year">Ongoing</div>
            <h3>Master's Studies</h3>
            <p>Currently pursuing postgraduate studies.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="contact" id="contact">
      <div class="container">
        <div class="contact-box">
          <div class="section-label">Get In Touch</div>
          <h2>Have a Project in <span class="accent">Mind?</span></h2>
          <p>
            I'm always interested in meaningful collaborations,
            technology projects, and opportunities to create something valuable.
            Let's connect and explore what we can build together.
          </p>

          <a class="btn btn-primary" href="mailto:prisoft@live.com">
            Send Me an Email ↗
          </a>

          <div class="social-links">
            <a href="https://github.com/tamerjuma" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://linkedin.com/in/tamerjuma/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="mailto:prisoft@live.com">Email ↗</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container footer-inner">
      <span>© <span id="year"></span> Tamer Jomaa. All rights reserved.</span>
      <a class="back-top" href="#home">Back to top ↑</a>
      <span>Designed & built with purpose.</span>
    </div>
  </footer>

  <script>
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');

    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.textContent = isOpen ? '✕' : '☰';
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      });
    });

    document.getElementById('year').textContent = new Date().getFullYear();
  </script>
</body>
</html>
