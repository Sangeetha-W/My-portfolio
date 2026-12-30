import { useEffect, useRef, useState } from 'react'
import './App.css'

const projects = [
  {
    title: 'Cyber Security Company Website',
    category: 'Freelance — HTML, CSS, JavaScript',
    description:
      'A responsive cybersecurity website that presents specialized security services through a clear, modern, and trustworthy interface.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Sangeetha-W/Cyber-Security-website',
    image: '/assets/projects/cyber-security.jpg',
  },
  {
    title: 'Complaint Manager',
    category: 'Zoho Creator — Automated ticket workflows and dashboards',
    description:
      'A workflow automation system for ticket logging, tracking, resolution pipelines, automated status updates, and dashboard monitoring.',
    technologies: ['Zoho Creator', 'Workflow', 'Dashboards'],
    github: 'https://github.com/Sangeetha-W/Complaint-Manager-and-Care-Bot',
    image: '/assets/projects/complaint-manager.jpg',
  },
  {
    title: 'Complaint Care Bot',
    category: 'AI Chatbot — Complaint registration and query resolution',
    description:
      'An AI-driven chatbot for automated complaint registration, query resolution, and status checking with a streamlined conversational flow.',
    technologies: ['AI Chatbot', 'Automation', 'Status Checks'],
    github: 'https://github.com/Sangeetha-W/Complaint-Manager-and-Care-Bot',
    image: '/assets/projects/complaint-care-bot.jpg',
  },
  {
    title: 'E-Commerce Web Store & Portfolio',
    category: 'HTML, Bootstrap, JavaScript',
    description:
      'A responsive digital storefront and portfolio featuring product listings, Bootstrap layouts, and functional JavaScript cart logic.',
    technologies: ['HTML', 'Bootstrap', 'JavaScript'],
    github: 'https://github.com/Sangeetha-W/digital-portfolio',
    image: '/assets/projects/e-commerce.jpg',
  },
]

const journey = [
  {
    date: '2023–2026',
    title: 'BCA Graduate',
    place: 'Srimathi Indira Gandhi College, Trichy',
    description: '78.15% aggregate · Bharathidasan University',
  },
  {
    date: 'Mar–Apr 2024',
    title: 'AI Intern',
    place: 'NaviTech R&D Pvt. Ltd.',
    description: 'Supported AI development tasks, project work, and deployment testing workflows.',
  },
  {
    date: 'Feb–Mar 2025',
    title: 'Front-End Developer Intern',
    place: 'Media Wave Technologies, Trichy',
    description: 'Designed responsive webpages, improved UI styling, and handled cross-browser debugging.',
  },
  {
    date: 'Jun–Jul 2025',
    title: 'Web Development Intern',
    place: 'InternPe',
    description: 'Built calculator and to-do apps and created a responsive e-commerce layout using HTML, CSS, and JavaScript.',
  },
]

const certifications = [
  {
    title: 'Full Stack Development',
    place: 'Steps to Skills Academic',
    description: 'Full stack development training covering modern frontend and backend foundations.',
  },
  {
    title: 'Zoho Creator Student Training',
    place: 'Young Creators Program',
    description: 'Low-code workflow development and business automation using Zoho Creator.',
  },
  {
    title: 'Zoho Cliqtrix & Student Hackathon',
    place: 'Hackathon Participation',
    description: 'Collaborative hackathon participation focused on practical problem-solving and Zoho tools.',
  },
  {
    title: 'Infosys Springboard',
    place: 'Python & Cloud Technologies',
    description: 'Foundational learning in Python programming and cloud technology concepts.',
  },
]

const skills = [
  { name: 'HTML5', categories: ['Frontend'] },
  { name: 'CSS3', categories: ['Frontend'] },
  { name: 'Bootstrap', categories: ['Frontend'] },
  { name: 'React', categories: ['Frontend'] },
  { name: 'JavaScript', categories: ['Languages', 'Frontend'] },
  { name: 'Java', categories: ['Languages'] },
  { name: 'MySQL', categories: ['Backend & DB'] },
  { name: 'Zoho Creator', categories: ['Tools'] },
  { name: 'Antigravity AI', categories: ['Tools'] },
  { name: 'Claude AI', categories: ['Tools'] },
  { name: 'Copilot AI', categories: ['Tools'] },
  { name: 'MS Office', categories: ['Tools'] },
  { name: 'Canva', categories: ['Tools'] },
  { name: 'PPT', categories: ['Tools'] },
  { name: '45 WPM Typing', categories: ['Tools'] },
]

const exploreCards = [
  { number: '01', kicker: 'CHAPTER ONE', title: 'The Full Story', target: 'journey' },
  { number: '02', kicker: 'MILESTONES', title: 'My Achievements', target: 'certifications' },
  { number: '03', kicker: 'MY TOOLKIT', title: 'My Skills', target: 'skills' },
  { number: '04', kicker: 'SELECTED WORK', title: 'My Projects', target: 'projects' },
]

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.82c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  )
}

function useCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    let frameId
    let width
    let height
    let time = 0

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (reducedMotion) draw()
    }

    const polygon = (cx, cy, radius, sides, rotation) => {
      context.beginPath()
      for (let index = 0; index <= sides; index += 1) {
        const angle = (Math.PI * 2 * index) / sides + rotation
        const x = cx + Math.cos(angle) * radius
        const y = cy + Math.sin(angle) * radius
        if (index === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      }
      context.closePath()
      context.stroke()
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      context.lineWidth = 1
      context.globalAlpha = 0.24
      const compact = width < 900
      const cx = compact ? width * 0.52 : width * 0.78
      const cy = compact ? height * 0.48 : height * 0.45
      const scale = compact ? 0.66 : 1

      context.strokeStyle = '#007BA7'
      polygon(cx, cy, 132 * scale, 6, time * 0.00015)
      polygon(cx, cy, 92 * scale, 6, -time * 0.00018)
      context.strokeStyle = '#FF2D95'
      polygon(cx + 62 * scale, cy + 20 * scale, 78 * scale, 5, -time * 0.0002)
      polygon(cx - 52 * scale, cy - 18 * scale, 58 * scale, 5, time * 0.00024)

      context.globalAlpha = 0.12
      context.strokeStyle = '#FFFFFF'
      polygon(cx, cy, 180 * scale, 8, time * 0.0001)
      context.globalAlpha = 1
      time += 16
      if (!reducedMotion) frameId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return canvasRef
}

function App() {
  const [gateOpen, setGateOpen] = useState(true)
  const [skillCategory, setSkillCategory] = useState('All')
  const [modal, setModal] = useState(null)
  const canvasRef = useCanvas()
  const modalRef = useRef(null)
  const previousFocusRef = useRef(null)
  const gateButtonRef = useRef(null)

  useEffect(() => {
    document.body.style.overflow = gateOpen ? 'hidden' : ''
    const main = document.querySelector('main')
    const footer = document.querySelector('footer')
    if (main) main.inert = gateOpen
    if (footer) footer.inert = gateOpen
    if (gateOpen) gateButtonRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
      if (main) main.inert = false
      if (footer) footer.inert = false
    }
  }, [gateOpen])

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('reveal-ready')
    const elements = [...document.querySelectorAll('[data-reveal]')]

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) {
      elements.forEach((element) => element.classList.add('reveal-visible'))
      return undefined
    }

    const reveal = (element) => {
      element.classList.add('reveal-visible')
      observer.unobserve(element)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' },
    )

    const getHashTarget = () => {
      if (!window.location.hash) return null
      try {
        return document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
      } catch {
        return null
      }
    }

    const revealHashTarget = () => {
      getHashTarget()?.querySelectorAll('[data-reveal]').forEach(reveal)
    }

    const hashTarget = getHashTarget()

    elements.forEach((element) => {
      const bounds = element.getBoundingClientRect()
      const isAboveViewport = bounds.bottom <= 0
      const isInViewport = bounds.top < window.innerHeight && bounds.bottom >= 0
      const isHashTarget = hashTarget?.contains(element)

      if (isAboveViewport || isInViewport || isHashTarget) {
        reveal(element)
      } else {
        observer.observe(element)
      }
    })
    revealHashTarget()
    window.addEventListener('hashchange', revealHashTarget)

    return () => {
      window.removeEventListener('hashchange', revealHashTarget)
      observer.disconnect()
    }
  }, [skillCategory])

  useEffect(() => {
    if (!modal) return
    const modalElement = modalRef.current
    const focusable = modalElement?.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )
    focusable?.[0]?.focus()
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeModal()
      if (event.key === 'Tab' && focusable?.length) {
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [modal])

  const closeGate = () => {
    setGateOpen(false)
  }

  function closeModal() {
    setModal(null)
    requestAnimationFrame(() => previousFocusRef.current?.focus())
  }

  const openModal = (item, kind) => {
    previousFocusRef.current = document.activeElement
    setModal({ ...item, kind })
  }

  const visibleSkills =
    skillCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.categories.includes(skillCategory))

  const handleTilt = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const card = event.currentTarget
    const bounds = card.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    card.style.transform = `perspective(900px) rotateX(${y * -7}deg) rotateY(${x * 7}deg) translateY(-6px)`
  }

  const resetTilt = (event) => {
    event.currentTarget.style.transform = ''
  }

  return (
    <div className="site">
      {gateOpen && (
        <div className="profile-gate" role="dialog" aria-modal="true" aria-label="Who's watching">
          <div className="gate-glow gate-glow--blue" />
          <div className="gate-glow gate-glow--rose" />
          <div className="gate-content">
            <p>The secret of getting ahead is getting started. — Mark Twain
</p>
            <h1>Let&apos;s Explore</h1>
            <button ref={gateButtonRef} className="profile-choice" type="button" onClick={closeGate}>
              <span className="profile-avatar">
                <img src="/assets/profile-gate.png" alt="Sangeetha" />
              </span>
              <strong>Click Here</strong>
            </button>
          </div>
        </div>
      )}

      <canvas id="bgCanvas" ref={canvasRef} aria-hidden="true" />

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow hero-reveal" style={{ '--delay': '0ms' }}>The future depends on what you do today. <br /> — Mahatma Gandhi</p>
            <h1 className="hero-reveal" style={{ '--delay': '180ms' }}><span>SANGEETHA</span>  <b>K.S</b></h1>
            <div className="badges hero-reveal" style={{ '--delay': '360ms' }}>
              <span>78.15%</span>
              <span>2026 BCA Graduate</span>
            </div>
            <p className="hero-summary hero-reveal" style={{ '--delay': '540ms' }}>
              Starting with strong fundamentals, growing with every project, and ready to build what’s next.
            </p>
            <div className="hero-actions hero-reveal" style={{ '--delay': '720ms' }}>
              <a className="button button--ghost" href="/assets/Sangeetha_KS_Resume.pdf" download>
                <DownloadIcon /> Download Resume
              </a>
              <a className="button button--ghost" href="https://github.com/Sangeetha-W" target="_blank" rel="noreferrer">
                <GithubIcon /> GitHub
              </a>
            </div>
          </div>
          <div className="hero-portrait">
            <div className="portrait-frame">
              <img src="/assets/profile-cutout-trimmed.png" alt="Sangeetha K.S" />
            </div>
          </div>
        </section>

        <section className="explore-section" aria-label="Continue exploring">
          <div className="marquee-track">
            {[...exploreCards, ...exploreCards].map((card, index) => (
              <div
                className="reveal-shell explore-reveal"
                key={`${card.number}-${index}`}
                data-reveal
                style={{ '--delay': `${((index % 4) + 1) * 80}ms` }}
              >
                <a
                  className="explore-card"
                  href={`#${card.target}`}
                  aria-hidden={index >= 4}
                  tabIndex={index >= 4 ? -1 : 0}
                >
                  <span className="explore-watermark">{card.number}</span>
                  <span className="explore-ring" />
                  <small>{card.kicker}</small>
                  <strong>{card.title}</strong>
                  <ArrowIcon />
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">It always seems impossible until it's done. <br /> — Nelson Mandela</p>
            <h2>Projects</h2>
          </div>
          <div className="project-row">
            {projects.map((project, index) => (
              <div
                className="reveal-shell project-reveal"
                key={project.title}
                data-reveal
                style={{ '--delay': `${((index % 4) + 1) * 80}ms` }}
              >
                <article
                  className="project-card"
                  tabIndex="0"
                  role="button"
                  onMouseMove={handleTilt}
                  onMouseLeave={resetTilt}
                  onFocus={(event) => event.currentTarget.classList.add('focused')}
                  onBlur={(event) => event.currentTarget.classList.remove('focused')}
                  onClick={() => openModal(project, 'project')}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      openModal(project, 'project')
                    }
                  }}
                >
                  <div className="project-preview">
                    <img src={project.image} alt="" />
                    <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="project-category">{project.category.split(' — ')[0]}</span>
                  </div>
                  <div className="project-info">
                    <p>{project.category}</p>
                    <h3>{project.title}</h3>
                    <span className="view-project">View Details <ArrowIcon /></span>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </section>

        <section className="section journey-section" id="journey">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Success is the sum of small efforts, repeated day in and day out. <br /> — Robert Collier</p>
            <h2>My Journey</h2>
          </div>
          <div className="journey-track">
            {journey.map((item, index) => (
              <div
                className="reveal-shell journey-reveal"
                key={item.title}
                data-reveal
                style={{ '--delay': `${((index % 4) + 1) * 80}ms` }}
              >
                <article
                  className="journey-card"
                  tabIndex="0"
                  role="button"
                  onClick={() => openModal(item, 'journey')}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      openModal(item, 'journey')
                    }
                  }}
                >
                  <small>{item.date}</small>
                  <h3>{item.title}</h3>
                  <p className="journey-place">{item.place}</p>
                  <p>{item.description}</p>
                </article>
              </div>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Learning never exhausts the mind. <br/> — Leonardo da Vinci</p>
            <h2>My Skill Universe</h2>
          </div>
          <div className="skills-layout">
            <div className="skill-tabs" role="tablist" aria-label="Skill categories">
              {['All', 'Languages', 'Frontend', 'Backend & DB', 'Tools'].map((category, index) => (
                <div
                  className="reveal-shell tab-reveal"
                  key={category}
                  data-reveal
                  style={{ '--delay': `${((index % 4) + 1) * 80}ms` }}
                >
                  <button
                    type="button"
                    role="tab"
                    id={`skill-tab-${category.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`}
                    aria-controls="skill-panel"
                    aria-selected={skillCategory === category}
                    tabIndex={skillCategory === category ? 0 : -1}
                    className={skillCategory === category ? 'active' : ''}
                    onClick={() => setSkillCategory(category)}
                    onKeyDown={(event) => {
                      const categories = ['All', 'Languages', 'Frontend', 'Backend & DB', 'Tools']
                      const currentIndex = categories.indexOf(category)
                      let nextIndex = currentIndex
                      if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % categories.length
                      if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + categories.length) % categories.length
                      if (event.key === 'Home') nextIndex = 0
                      if (event.key === 'End') nextIndex = categories.length - 1
                      if (nextIndex === currentIndex) return
                      event.preventDefault()
                      const nextCategory = categories[nextIndex]
                      setSkillCategory(nextCategory)
                      requestAnimationFrame(() => {
                        document.getElementById(
                          `skill-tab-${nextCategory.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`,
                        )?.focus()
                      })
                    }}
                  >
                    {category}
                  </button>
                </div>
              ))}
            </div>
            <div
              className="skill-grid"
              role="tabpanel"
              id="skill-panel"
              aria-labelledby={`skill-tab-${skillCategory.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`}
            >
              {visibleSkills.map((skill, index) => (
                <div
                  className="reveal-shell skill-reveal"
                  key={skill.name}
                  style={{ '--delay': `${((index % 4) + 1) * 80}ms` }}
                >
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section certifications-section" id="certifications">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Do what you can, with what you have, where you are. <br /> — Theodore Roosevelt</p>
            <h2>Certifications & Hackathons</h2>
          </div>
          <div className="cert-track">
            {certifications.map((item, index) => (
              <div
                className="reveal-shell cert-reveal"
                key={item.title}
                data-reveal
                style={{ '--delay': `${((index % 4) + 1) * 80}ms` }}
              >
                <article
                  className="cert-card"
                  tabIndex="0"
                  role="button"
                  onClick={() => openModal(item, 'certification')}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      openModal(item, 'certification')
                    }
                  }}
                >
                  <span>0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.place}</p>
                </article>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="reveal-shell footer-reveal" data-reveal style={{ '--delay': '80ms' }}>
          <p className="footer-kicker">Make it work, make it right, make it fast. <br /> — Kent Beck</p>
          <h2>TO BE CONTINUED...</h2>
          <p className="footer-copy">The best way to predict the future is to invent it.</p>
          <div className="contact-buttons">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=sangeetha2005saravananks%40gmail.com&authuser=sangeetha2005saravananks%40gmail.com"
              target="_blank"
              rel="noreferrer"
            >
              Email
            </a>
            <a href="https://wa.me/916380886916" target="_blank" rel="noreferrer">WhatsApp</a>
            <a href="https://www.linkedin.com/in/k-s-sangeetha-saravanan/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/Sangeetha-W" target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <small>© 2026 Sangeetha K.S · Tiruchirappalli, India</small>
        </div>
      </footer>

      {modal && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeModal()
        }}>
          <section ref={modalRef} className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" type="button" aria-label="Close details" onClick={closeModal}>×</button>
            <p className="eyebrow">{modal.kind === 'project' ? 'PROJECT DETAILS' : modal.kind === 'journey' ? 'JOURNEY EPISODE' : 'CERTIFICATION'}</p>
            <h2 id="modal-title">{modal.title}</h2>
            {modal.kind === 'project' && (
              <>
                <p>{modal.description}</p>
                <div className="modal-tags">
                  {modal.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                <a className="button button--primary" href={modal.github} target="_blank" rel="noreferrer">
                  <GithubIcon /> View GitHub
                </a>
              </>
            )}
            {modal.kind === 'journey' && (
              <>
                <p className="modal-place">{modal.place}</p>
                <p>{modal.description}</p>
                <span className="modal-date">{modal.date}</span>
              </>
            )}
            {modal.kind === 'certification' && (
              <>
                <p className="modal-place">{modal.place}</p>
                <p>{modal.description}</p>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default App
