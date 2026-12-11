import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const marqueeImages = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
]

const projects = [
  { name: 'Frame Gallery', type: 'Interactive 3D', href: 'https://sahil31032011-hub.github.io/Frame-Gallery/', description: 'An interactive 3D art gallery where visitors can explore a virtual exhibition, view citrus-inspired prints, and discover artwork details. Built with Three.js, HTML, CSS, and JavaScript.', images: [
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261120_071134_02d2d6ba-ed91-4c3f-87c4-1354b61b5882.png&w=1280&q=85',
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261120_071134_02d2d6ba-ed91-4c3f-87c4-1354b61b5882.png&w=1280&q=85',
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261120_071134_02d2d6ba-ed91-4c3f-87c4-1354b61b5882.png&w=1280&q=85',
  ]},
  { name: 'AERO-DRIFT', type: 'Interactive Product Concept', href: 'https://sahil31032011-hub.github.io/AERO-DRIFT/', description: 'A single-page sneaker colourway selector featuring 12 running-shoe designs. Explore colour themes with animated transitions, navigate by keyboard or touch, and try the wishlist, size guide, and add-to-bag interactions. Built with HTML, CSS, and vanilla JavaScript.', images: [
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261206_111544_6033edfa-72b6-4565-bea5-98af606a7577.png&w=1280&q=85',
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261206_071531_25726926-dfbe-42fd-9a1b-4d359b7cbfd6.png&w=1280&q=85',
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261206_064931_d6df0d15-119a-4b3c-92ab-fa3f5edaa476.png&w=1280&q=85',
  ]},
  { name: 'HalvenMotos', type: 'Superbike Brand Concept', href: 'https://sahil31032011-hub.github.io/HALVENMOTOS/', description: 'A cinematic superbike concept showcase with a WebGL-rendered motorcycle, four interactive paint finishes, colour-selection controls, animated transitions, and responsive layouts. Includes a specifications panel and concept enquiry interface. Built with HTML, CSS, and JavaScript. Motorcycle specifications and performance figures are illustrative demo content.', images: [
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261206_111544_6033edfa-72b6-4565-bea5-98af606a7577.png&w=1280&q=85',
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261206_071531_25726926-dfbe-42fd-9a1b-4d359b7cbfd6.png&w=1280&q=85',
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261206_064931_d6df0d15-119a-4b3c-92ab-fa3f5edaa476.png&w=1280&q=85',
  ]},
]

const services = [
  ['01', '3D Modeling', 'Creation of detailed objects, characters, or environments tailored to specific needs, ideal for games, products, and visualizations.'],
  ['02', 'Rendering', 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials.'],
  ['03', 'Motion Design', 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.'],
  ['04', 'Branding', 'Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence.'],
  ['05', 'Web Design', 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.'],
]
function FadeIn({ children, delay = 0, y = 30, x = 0, className = '' }: { children: ReactNode; delay?: number; y?: number; x?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, margin: '50px', amount: 0 }} transition={{ duration: .7, delay, ease: [.25, .1, .25, 1] }}>{children}</motion.div>
}

function ContactButton() {
  return <a href="mailto:sahilkamal31032011@gmail.com?subject=Portfolio%20Enquiry" className="contact-button inline-flex items-center gap-3 rounded-full px-8 py-3.5 text-xs font-medium uppercase tracking-[.18em] text-white sm:px-10 md:px-12 md:py-4 md:text-base">Contact Me <ArrowUpRight size={17} /></a>
}

function Magnet({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const move = (event: MouseEvent) => {
      const rect = node.getBoundingClientRect()
      const dx = event.clientX - (rect.left + rect.width / 2)
      const dy = event.clientY - (rect.top + rect.height / 2)
      if (Math.abs(dx) < rect.width / 2 + 150 && Math.abs(dy) < rect.height / 2 + 150) setOffset({ x: dx / 3, y: dy / 3 })
      else setOffset({ x: 0, y: 0 })
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [])
  return <div ref={ref} style={{ transform: `translate3d(${offset.x}px,${offset.y}px,0)`, transition: offset.x || offset.y ? 'transform .3s ease-out' : 'transform .6s ease-in-out', willChange: 'transform' }}>{children}</div>
}

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['About', '#about'], ['Price', '#services'], ['Projects', '#projects'], ['Contact', 'mailto:sahilkamal31032011@gmail.com?subject=Portfolio%20Enquiry']]
  return <section className="relative flex min-h-screen flex-col overflow-hidden px-6 md:px-10">
    <FadeIn className="relative z-30" y={-20}>
      <nav className="flex items-center justify-between pt-6 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] md:pt-8 md:text-lg">
        <a href="#top" className="text-xl font-black tracking-tight md:text-2xl">J<span className="text-fuchsia-500">.</span></a>
        <div className="hidden flex-1 items-center justify-between pl-[15%] md:flex">{links.map(([label, href]) => <a key={label} href={href} className="transition-opacity duration-200 hover:opacity-60">{label}</a>)}</div>
        <button aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">{menuOpen ? <X /> : <Menu />}</button>
      </nav>
    </FadeIn>
    {menuOpen && <div className="absolute right-5 top-20 z-40 flex flex-col gap-5 rounded-2xl border border-white/15 bg-[#171717] p-6 text-right uppercase tracking-widest md:hidden">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</div>}
    <div className="relative z-0 mt-8 overflow-hidden sm:mt-4 md:-mt-5"><FadeIn delay={.15} y={40}><h1 className="hero-heading whitespace-nowrap text-[14vw] font-black uppercase leading-none tracking-tight sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">Hi, i&apos;m Sahil</h1></FadeIn></div>
    <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
      <FadeIn delay={.6} y={30}><Magnet><img src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png" alt="3D portrait of Sahil" className="w-full object-contain" /></Magnet></FadeIn>
    </div>
    <div className="relative z-20 mt-auto flex items-end justify-between gap-4 pb-7 sm:pb-8 md:pb-10">
      <FadeIn delay={.35} y={20}><p className="max-w-[160px] text-[clamp(.75rem,1.4vw,1.5rem)] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]">A 3D creator driven by crafting striking and unforgettable projects.</p></FadeIn>
      <FadeIn delay={.5} y={20}><ContactButton /></FadeIn>
    </div>
  </section>
}

function Marquee() {
  const section = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    const update = () => { if (section.current) { const top = section.current.getBoundingClientRect().top + window.scrollY; setOffset((window.scrollY - top + window.innerHeight) * .3) } }
    window.addEventListener('scroll', update, { passive: true }); update()
    return () => window.removeEventListener('scroll', update)
  }, [])
  const row1 = marqueeImages.slice(0, 11)
  const row2 = marqueeImages.slice(11)
  return <section ref={section} className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
    <div className="mb-3 flex gap-3" style={{ transform: `translateX(${offset - 200}px)` }}>{[...row1, ...row1, ...row1].map((src, i) => <img key={i} src={src} loading="lazy" className="marquee-tile" alt="Selected digital design work" />)}</div>
    <div className="flex gap-3" style={{ transform: `translateX(-${offset - 200}px)` }}>{[...row2, ...row2, ...row2].map((src, i) => <img key={i} src={src} loading="lazy" className="marquee-tile" alt="Selected digital design work" />)}</div>
  </section>
}

function About() {
  const text = "With more than five years of experience in design, I focus on branding, web design, and user experience. I truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!"
  const target = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target, offset: ['start 0.8', 'end 0.2'] })
  return <section id="about" className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-24 sm:px-8 md:px-10">
    <FadeIn x={-80} y={0} delay={.1}><img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" alt="" className="absolute left-[1%] top-[4%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]" /></FadeIn>
    <FadeIn x={-80} y={0} delay={.25}><img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" alt="" className="absolute bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]" /></FadeIn>
    <FadeIn x={80} y={0} delay={.15}><img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" alt="" className="absolute right-[1%] top-[4%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]" /></FadeIn>
    <FadeIn x={80} y={0} delay={.3}><img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" alt="" className="absolute bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]" /></FadeIn>
    <div className="relative z-10 flex max-w-3xl flex-col items-center gap-10 text-center sm:gap-14 md:gap-16">
      <FadeIn><h2 className="hero-heading text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">About me</h2></FadeIn>
      <p ref={target} className="text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#D7E2EA]">{text.split('').map((char, i) => {
        const start = i / text.length, end = start + 1 / text.length
        return <Character key={i} char={char} progress={scrollYProgress} start={start} end={end} />
      })}</p>
      <FadeIn delay={.15}><ContactButton /></FadeIn>
    </div>
  </section>
}

function Character({ char, progress, start, end }: { char: string; progress: ReturnType<typeof useScroll>['scrollYProgress']; start: number; end: number }) {
  const opacity = useTransform(progress, [start, end], [.2, 1])
  return <span className="relative inline-block"><span className="opacity-20">{char === ' ' ? '\u00a0' : char}</span><motion.span style={{ opacity }} className="absolute inset-0">{char === ' ' ? '\u00a0' : char}</motion.span></span>
}

function Services() {
  return <section id="services" className="rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32">
    <FadeIn><h2 className="mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none sm:mb-20 md:mb-28">Services</h2></FadeIn>
    <div className="mx-auto max-w-5xl">{services.map(([number, name, description], i) => <FadeIn key={number} delay={i * .1}><div className="flex items-center gap-5 border-b border-black/15 py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12"><span className="min-w-[1.2em] text-[clamp(3rem,10vw,140px)] font-black leading-none">{number}</span><div><h3 className="mb-2 text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase">{name}</h3><p className="max-w-2xl text-[clamp(.85rem,1.6vw,1.25rem)] font-light leading-relaxed opacity-60">{description}</p></div></div></FadeIn>)}</div>
  </section>
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (projects.length - 1 - index) * .03])
  const smoothScale = useSpring(scale, { stiffness: 100, damping: 20 })
  return <div ref={ref} className="relative h-[85vh] min-h-[560px]" style={{ zIndex: index + 1 }}>
    <motion.article style={{ scale: smoothScale, top: `${index * 28 + 96}px` }} className="project-card sticky mx-auto flex h-[min(78vh,780px)] min-h-[500px] w-full flex-col overflow-hidden rounded-[32px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[45px] sm:p-6 md:rounded-[60px] md:p-8">
      <div className="mb-4 flex items-center gap-3 sm:mb-6 sm:gap-5">
        <span className="hero-heading text-[clamp(2.5rem,7vw,6rem)] font-black leading-none">0{index + 1}</span>
        <div className="min-w-0 flex-1"><p className="text-[10px] uppercase tracking-[.2em] text-white/50 sm:text-xs">{project.type} project</p><h3 className="truncate text-lg font-medium uppercase sm:text-2xl md:text-3xl">{project.name}</h3></div>
        <a href={project.href || "mailto:sahilkamal31032011@gmail.com?subject=Portfolio%20Enquiry?subject=Project%20enquiry"} target={project.href ? "_blank" : undefined} rel={project.href ? "noreferrer" : undefined} className="outline-button hidden items-center gap-2 px-5 py-3 text-xs uppercase tracking-widest sm:inline-flex sm:text-sm">Live Project <ArrowUpRight size={16} /></a>
      </div>
      {project.description && <p className="mb-3 max-w-4xl text-xs leading-relaxed text-white/65 sm:text-sm">{project.description}</p>}
      <div className="grid min-h-0 flex-1 grid-cols-[.8fr_1.2fr] gap-2 sm:gap-3">
        <div className="flex min-h-0 flex-col gap-2 sm:gap-3">
          {[0, 1].map((imageIndex) => <div key={imageIndex} className={`relative min-h-0 w-full overflow-hidden rounded-[22px] sm:rounded-[35px] md:rounded-[45px] ${imageIndex === 0 ? 'h-[42%]' : 'flex-1'}`}>
            <img src={project.name === 'HalvenMotos' ? 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261122_131809_0c1477f1-f13a-4b07-84e4-6ad1f33c15c5.png' : project.images[imageIndex]} alt={project.name + ' preview ' + (imageIndex + 1)} loading="lazy" className={project.name === 'HalvenMotos' ? 'absolute max-w-none' : 'h-full w-full object-cover'} style={project.name === 'HalvenMotos' ? { width: '200%', height: '200%', left: imageIndex === 1 ? '-100%' : '0', top: '0' } : undefined} />
          </div>)}
        </div>
        <div className="relative min-h-0 overflow-hidden rounded-[22px] sm:rounded-[35px] md:rounded-[45px]">
          <img src={project.name === 'HalvenMotos' ? 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261122_131809_0c1477f1-f13a-4b07-84e4-6ad1f33c15c5.png' : project.images[2]} alt={project.name + ' main preview'} loading="lazy" className={project.name === 'HalvenMotos' ? 'absolute max-w-none' : 'h-full w-full object-cover'} style={project.name === 'HalvenMotos' ? { width: '200%', height: '200%', left: '0', top: '-100%' } : undefined} />
        </div>
      </div>
      <a href={project.href || "mailto:sahilkamal31032011@gmail.com?subject=Portfolio%20Enquiry?subject=Project%20enquiry"} target={project.href ? "_blank" : undefined} rel={project.href ? "noreferrer" : undefined} className="outline-button mt-3 inline-flex w-fit items-center gap-2 px-5 py-2.5 text-[10px] uppercase tracking-widest sm:hidden">Live Project <ArrowUpRight size={14} /></a>
    </motion.article>
  </div>
}

function Projects() {
  return <section id="projects" className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pb-32">
    <FadeIn><h2 className="hero-heading mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none sm:mb-20 md:mb-28">Project</h2></FadeIn>
    <div className="mx-auto max-w-6xl">{projects.map((project, i) => <ProjectCard key={project.name} project={project} index={i} />)}</div>
  </section>
}

function Footer() {
  return <footer id="contact" className="flex flex-col items-start justify-between gap-8 border-t border-white/15 bg-[#0C0C0C] px-6 py-10 sm:flex-row sm:items-end md:px-10">
    <div><p className="mb-2 text-xs uppercase tracking-[.2em] text-white/50">Have a project in mind?</p><a href="https://mail.google.com/mail/u/0/?view=cm&fs=1&to=sahilkamal31032011%40gmail.com&su=Portfolio%20Enquiry" target="_blank" rel="noreferrer" className="hero-heading text-4xl font-black uppercase sm:text-6xl">Let's talk.</a></div>
    <div className="flex flex-col gap-2 text-xs uppercase tracking-widest text-white/60 sm:items-end"><a href="mailto:sahilkamal31032011@gmail.com?subject=Portfolio%20Enquiry" className="hover:text-white">sahilkamal31032011@gmail.com</a><span>© {new Date().getFullYear()} Sahil — 3D Creator</span></div>
  </footer>
}

export default function App() {
  return <main id="top" className="overflow-x-clip bg-[#0C0C0C] font-['Kanit'] text-[#D7E2EA]"><Hero /><Marquee /><About /><Services /><Projects /><Footer /></main>
}
