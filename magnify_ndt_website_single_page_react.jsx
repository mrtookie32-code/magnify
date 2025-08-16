<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Magnify LLC</title>
  <style>
    body {margin:0; font-family: Arial, sans-serif; background:#f9fafb; color:#111827;}
    header {position:sticky; top:0; background:#fff; border-bottom:1px solid #e5e7eb; padding:10px 20px; display:flex; justify-content:space-between; align-items:center;}
    header img {height:40px;}
    nav a {margin:0 10px; text-decoration:none; color:#1e3a8a; font-weight:600;}
    nav a.button {background:#1e3a8a; color:#fff; padding:6px 12px; border-radius:6px;}
    section {padding:60px 20px; max-width:1100px; margin:auto;}
    h1,h2,h3 {color:#1e3a8a;}
    .hero {background:linear-gradient(to bottom,#1e3a8a,#1e40af); color:#fff;}
    .hero .content {max-width:600px;}
    .grid {display:grid; gap:20px;}
    .services .card, .industries .card, .values .card {background:#fff; border:1px solid #e5e7eb; border-radius:12px; padding:20px;}
    .projects article {background:#fff; border:1px solid #e5e7eb; border-radius:12px; overflow:hidden;}
    .projects img {width:100%; height:180px; object-fit:cover;}
    footer {background:#fff; border-top:1px solid #e5e7eb; padding:40px 20px; font-size:14px;}
  </style>
</head>
<body>
  <header>
    <div class="logo">
      <img src="Mangnify.png" alt="Magnify Logo">
    </div>
    <nav>
      <a href="#services">Services</a>
      <a href="#industries">Industries</a>
      <a href="#quality">Quality</a>
      <a href="#projects">Projects</a>
      <a href="#values">Values</a>
      <a href="#contact" class="button">Request a Quote</a>
    </nav>
  </header>

  <section class="hero">
    <div class="content">
      <h1>Inspect Today, Build Tomorrow</h1>
      <p>Certified welding inspection, quality control management, and nondestructive testing (NDT) that reduce liability and elevate confidence—from fabrication floors to critical infrastructure.</p>
      <p><a href="#contact" class="button">Schedule Inspection</a></p>
    </div>
  </section>

  <section id="services" class="services">
    <h2>Services</h2>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(250px,1fr));">
      <div class="card"><h3>Visual Weld Inspection (VT)</h3><p>Code-based acceptance with detailed photo documentation and punch lists.</p></div>
      <div class="card"><h3>Magnetic Particle Testing (MT)</h3><p>Surface and slightly subsurface cracking on ferrous components.</p></div>
      <div class="card"><h3>Liquid Penetrant Testing (PT)</h3><p>Color-contrast and fluorescent methods for nonporous materials.</p></div>
      <div class="card"><h3>Ultrasonic Testing (UT)</h3><p>Thickness, shear-wave flaw detection, and weld scanning.</p></div>
      <div class="card"><h3>QA/QC Program Management</h3><p>Procedures, ITPs, hold points, NCR/CAR workflows, and turnover packages.</p></div>
      <div class="card"><h3>Welder & Procedure Qualification</h3><p>WPS/PQR development, welder continuity, and code compliance.</p></div>
    </div>
  </section>

  <section id="industries" class="industries">
    <h2>Industries We Serve</h2>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));">
      <div class="card">Steel Fabrication</div>
      <div class="card">Power & Energy</div>
      <div class="card">Transportation & Bridges</div>
      <div class="card">Aerospace & Manufacturing</div>
    </div>
  </section>

  <section id="quality" class="quality" style="background:#1e3a8a; color:#fff;">
    <h2>Quality Without Compromise</h2>
    <ul>
      <li>Process-driven ITPs and hold points</li>
      <li>Digital reporting with photo evidence and measured data</li>
      <li>Calibrated equipment and Level II/III oversight</li>
      <li>Corrective/Preventive action and continuous improvement</li>
    </ul>
  </section>

  <section id="projects" class="projects">
    <h2>Recent Work</h2>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));">
      <article>
        <img src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=1600&auto=format&fit=crop" alt="Project" />
        <div class="content"><h3>Project 1 – Placeholder</h3><p>Real projects and testimonials will be added here soon.</p></div>
      </article>
      <article>
        <img src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=1600&auto=format&fit=crop" alt="Project" />
        <div class="content"><h3>Project 2 – Placeholder</h3><p>Real projects and testimonials will be added here soon.</p></div>
      </article>
      <article>
        <img src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=1600&auto=format&fit=crop" alt="Project" />
        <div class="content"><h3>Project 3 – Placeholder</h3><p>Real projects and testimonials will be added here soon.</p></div>
      </article>
    </div>
  </section>

  <section id="values" class="values">
    <h2>Our Values</h2>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(250px,1fr));">
      <div class="card"><h3>Integrity Above All</h3><p>We honor every commitment—no ghosting, no bait-and-switch. Transparent, fair treatment from day one.</p></div>
      <div class="card"><h3>Accountability in Action</h3><p>Ownership of results, rapid issue resolution, and proactive communication.</p></div>
      <div class="card"><h3>Quality Without Compromise</h3><p>Highest standards in safety, compliance, and documentation.</p></div>
      <div class="card"><h3>Continuous Improvement</h3><p>Training, technology, and smarter processes to deliver more value every project.</p></div>
    </div>
  </section>

  <section id="contact" class="contact" style="background:#f3f4f6;">
    <h2>Request a Quote</h2>
    <p>Tell us about your project. We typically respond the same day.</p>
    <p><strong>Phone:</strong> (817) 764-9845<br />
       <strong>Email:</strong> <a href="mailto:mrtookie32@yahoo.com">mrtookie32@yahoo.com</a><br />
       <strong>Location:</strong> South Bend, IN</p>
  </section>

  <footer>
    <img src="Mangnify.png" alt="Magnify Logo" style="height:30px;" />
    <p>© 2025 Magnify LLC. All rights reserved.</p>
  </footer>
</body>
</html>
