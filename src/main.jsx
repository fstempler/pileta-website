import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import '@fontsource/dm-sans/latin-400.css'
import s from './Home.module.scss'

gsap.registerPlugin(ScrollTrigger)

const email = 'hola@piletaestudio.com'
const contact = 'mailto:' + email
const channels = [
  ['Mail', contact, 'hola@', '.com'],
  ['Instagram', 'https://www.instagram.com/piletaestudio/', '@'],
  ['LinkedIn', 'https://www.linkedin.com/company/piletaestudio/', 'linkedin.com/company/'],
]
const services = [
  [
    'Identidad y marca',
    'Naming, estrategia visual, sistemas gráficos, tono y presencia de marca.',
  ],
  [
    'Producto',
    'Concepto, desarrollo formal, CMF, visualización, gráfica aplicada y preparación para producción.',
  ],
  [
    'Comunicación visual',
    'Dirección de Arte, Contenido, Piezas Digitales, Presentaciones, Renderización',
  ],
  [
    'Interiorismo/espacios',
    'Concepto, Identidad Espacial, Materialidad y Experiencia.',
  ],
]
const steps = [
  [
    'Escuchamos',
    'Entendemos el contexto, el objetivo, el mercado y el punto exacto donde está el proyecto.',
  ],
  [
    'Ordenamos',
    'Convertimos intuiciones, referencias y necesidades en una dirección clara.',
  ],
  [
    'Diseñamos',
    'Desarrollamos propuestas visuales, formales y estratégicas con criterio.',
  ],
  [
    'Concretamos',
    'Preparamos entregables, piezas, archivos o lineamientos para que el proyecto avance.',
  ],
]
const projects = [
  'Diseño de interfaz móvil',
  'Indumentaria deportiva',
  'Gráfica para MTB',
  'Ciclismo de montaña',
  'Detalles de bicicleta',
  'Calzado deportivo',
]
const asset = (name) => '/assets/' + name + '.svg'

function useMotion() {
  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ anchors: true, autoRaf: true })
      lenis.on('scroll', ScrollTrigger.update)
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 24,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 96%', once: true },
        })
      })
      return () => lenis.destroy()
    })
    return () => media.revert()
  }, [])
}

function Logo({ footer = false }) {
  const prefix = footer ? 'footer-' : ''
  return (
    <a
      href="#inicio"
      className={footer ? s.wordmark : s.logo}
      aria-label="Pileta Estudio, inicio"
    >
      {!footer && <img src={asset('symbol')} alt="" />}
      <span>
        <img src={asset(prefix + 'name')} alt="" />
        <img src={asset(prefix + 'studio')} alt="" />
      </span>
    </a>
  )
}

function Button({ href, children, variant = 'solid' }) {
  const arrow =
    { solid: 'arrow-dark', cta: 'arrow-cta' }[variant] || 'arrow-light'
  return (
    <a href={href} className={s.button + ' ' + s[variant]}>
      {children}
      <picture>
        {['solid', 'cta'].includes(variant) && (
          <source
            media="(max-width: 740px)"
            srcSet={asset(
              variant === 'solid' ? 'arrow-mobile' : 'arrow-cta-mobile',
            )}
          />
        )}
        <img src={asset(arrow)} alt="" />
      </picture>
    </a>
  )
}

function Hero() {
  return (
    <>
      <section className={s.hero}>
        <h1>
          Diseñamos
          <br />
          desde
          <br />
          la idea
          <br />
          hasta
          <br />
          el <span>objeto.</span>
        </h1>
        <div>
          <p>Nos metemos donde la idea todavía no tiene forma.</p>
          <Button href="#contacto">Hablemos de tu proyecto</Button>
          <Button href="#proyectos" variant="outline">
            Ver proyectos
          </Button>
        </div>
      </section>
      <ul className={s.brands} aria-label="Marcas">
        {['Zapier', 'Spotify', 'Zoom', 'Slack', 'Amazon', 'Adobe'].map(
          (name) => (
            <li key={name}>
              <img src={asset(name.toLowerCase())} alt={name} />
            </li>
          ),
        )}
      </ul>
    </>
  )
}

function Services() {
  return (
    <section id="servicios" className={s.services}>
      <div className={s.inner}>
        <div className={s.heading} data-reveal>
          <p className={s.tag}>Qué hacemos</p>
          <h2>Diseñamos</h2>
        </div>
        <div className={s.cards}>
          {services.map(([name, copy]) => (
            <a
              key={name}
              href={
                contact +
                '?subject=' +
                encodeURIComponent('Consulta sobre ' + name)
              }
            >
              <h3>
                {name.includes('/') ? (
                  <>
                    Interiorismo/
                    <wbr />
                    espacios
                  </>
                ) : (
                  name
                )}
              </h3>
              <div>
                <p>{copy}</p>
                <img src={asset('arrow')} alt="" />
              </div>
            </a>
          ))}
        </div>
        <div className={s.ask}>
          <p>
            Ordenamos ideas, definimos criterios y construimos sistemas para que
            tu proyecto pueda crecer.
          </p>
          <Button href="#contacto" variant="inverse">
            ¿Qué estás desarrollando?
          </Button>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="proceso" className={s.process}>
      <div data-reveal>
        <p className={s.tag}>Cómo trabajamos</p>
        <h2>
          Cuatro
          <br />
          tiempos <span>Una dirección</span>
        </h2>
      </div>
      <ol>
        {steps.map(([name, copy], index) => (
          <li key={name}>
            <span>0{index + 1}</span>
            <div>
              <h3>{name}</h3>
              <p>{copy}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Gallery() {
  const [paused, setPaused] = useState(false)
  const strip = (second) => (
    <div className={s.strip} aria-hidden={second}>
      {[0, 1, 2].map((loop) => (
        <div className={s.track} key={loop} aria-hidden={loop !== 0}>
          {projects.map((name, i) => (
            <img
              src={'/assets/project-' + (i + 1) + '.webp'}
              key={name}
              alt={name}
              loading="lazy"
            />
          ))}
        </div>
      ))}
    </div>
  )
  return (
    <section className={s.gallery} id="proyectos" data-paused={paused}>
      {strip(false)}
      <div className={s.caption}>
        <p className={s.tag}>Proyectos</p>
        <h2>
          Algunos tocaron el agua <span>Otros siguen en movimiento</span>
        </h2>
        <button
          aria-label={paused ? 'Reproducir galería' : 'Pausar galería'}
          onClick={() => setPaused(!paused)}
        ></button>
      </div>
      {strip(true)}
    </section>
  )
}

function Contact() {
  const [active, setActive] = useState(null)
  const [, , prefix, suffix] = channels[active] ?? []
  return (
    <>
      <section id="contacto" className={s.contact}>
        <p className={s.tag}>Contacto</p>
        <h2 data-reveal>
          ¿Tenés una
          <br />
          idea o un
          <br />
          proyecto
          <br />
          en marcha?
        </h2>
        <p>Podemos ayudarte a ordenarlo, diseñarlo y hacerlo visible.</p>
        <Button variant="cta" href={contact}>
          Animate a dar el salto
        </Button>
      </section>
      <div
        className={s.channels}
        onMouseLeave={() => setActive(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setActive(null)
        }}
      >
        <div>
          {channels.map(([label, url], i) => (
            <a
              key={label}
              href={url}
              onFocus={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              {label}
            </a>
          ))}
        </div>
        <a className={s.handle} href={channels[active ?? 0][1]}>
          {prefix && (
            <span key={prefix} className={s.prefix} data-linkedin={active === 2}>
              {prefix}
            </span>
          )}
          <span>piletaestudio</span>
          {suffix && <span className={s.suffix}>{suffix}</span>}
        </a>
      </div>
    </>
  )
}

function Footer() {
  return (
    <footer>
      <div className={s.links}>
        <div>
          <Logo footer />
          <p>
            Diseño de identidad, producto y comunicación. Desde la idea hasta el
            objeto.
          </p>
        </div>
        <div>
          <h3>Estudio</h3>
          <a href="#servicios">Qué hacemos</a>
          <a href="#proceso">Cómo trabajamos</a>
          <a href="#proyectos">Proyectos</a>
        </div>
        <div>
          <h3>Estudio</h3>
          {['Términos y Condiciones', 'Política de Privacidad'].map((label) => (
            <a
              key={label}
              href={
                contact + '?subject=' + encodeURIComponent('Solicito ' + label)
              }
              title="Solicitar por correo"
            >
              {label}
            </a>
          ))}
        </div>
        <div>
          <h3>Conectar</h3>
          {channels.slice(1).map(([name, url]) => (
            <a key={name} href={url}>
              {name} <img src={asset('external')} alt="" />
            </a>
          ))}
          <a href="#contacto">Contacto</a>
        </div>
      </div>
      <div className={s.credit}>
        <span>© 2026 Pileta Estudio</span>
        <span>Diseño en movimiento</span>
      </div>
    </footer>
  )
}

function App() {
  useMotion()
  return (
    <div id="inicio">
      <header>
        <Logo />
        <Button href="#contacto" variant="nav">
          Sumergite
        </Button>
      </header>
      <main>
        <Hero />
        <Services />
        <Process />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
