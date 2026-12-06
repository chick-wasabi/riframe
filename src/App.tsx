import { ArrowUpRight, Camera, Clapperboard, Film, Image, Layers, MonitorPlay, Palette, PenTool, Scissors, Sparkles, Video } from 'lucide-react'
import type { ComponentType } from 'react'

const videos = {
  background: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_150203_44a5bd32-516a-47ce-a077-8acbf9aa8991.mp4',
  approach: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_154543_d5b83fc1-9cea-44f3-b5e8-8f325935211a.mp4',
  tools: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_153148_d7a3e1dd-e5d0-4ce6-8306-00d7522ecc44.mp4',
}

const experience = [
  { when: 'MAR 2026 — NOW', role: 'Video Editor', place: 'Prasar Bharati — Doordarshan', detail: 'Mandi House Headquarters, New Delhi' },
  { when: 'PREVIOUS', role: 'Video Editor', place: 'VHI Solutions', detail: 'Production Firm' },
  { when: 'PREVIOUS', role: 'Video Editor', place: 'Sea Water Ideas & Execution Pvt. Ltd.', detail: '2025 Bihar Vidhan Sabha Election project · 9 months of editing and post-production' },
  { when: 'PREVIOUS', role: 'Video Editor', place: 'Summit PolCom, Democratic Charkha & Live Bihar', detail: '' },
]

const services = [
  'Reels & Short-form Videos', 'News & Media Content',
  'Political Campaign Videos', 'Documentary Editing',
  'Brand & Promotional Videos', 'Social Media Content',
  'Video Post-production', 'Visual Storytelling',
]

type Icon = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>
type Tool = { name: string; Icon?: Icon; initials?: string }

const firstRow: Tool[] = [
  { name: 'Adobe Premiere Pro', initials: 'Pr' }, { name: 'Canva', initials: 'C' },
  { name: 'CapCut', initials: 'Cc' }, { name: 'Scissors', Icon: Scissors },
  { name: 'Layers', Icon: Layers }, { name: 'Palette', Icon: Palette },
  { name: 'Pen tool', Icon: PenTool }, { name: 'Camera', Icon: Camera },
]
const secondRow: Tool[] = [
  { name: 'Film', Icon: Film }, { name: 'Monitor play', Icon: MonitorPlay },
  { name: 'Image', Icon: Image }, { name: 'Video', Icon: Video },
  { name: 'Clapperboard', Icon: Clapperboard }, { name: 'Palette', Icon: Palette },
  { name: 'Layers', Icon: Layers }, { name: 'Camera', Icon: Camera },
]

function Label({ children, centered = false }: { children: string; centered?: boolean }) {
  return <div className={`flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.23em] text-white/75 ${centered ? 'justify-center' : ''}`}>
    <Sparkles size={12} strokeWidth={1.5} aria-hidden="true" />
    <span>{children}</span>
    <Sparkles size={12} strokeWidth={1.5} aria-hidden="true" />
  </div>
}

function BackgroundVideo({ src }: { src: string }) {
  return <video className="absolute inset-0 h-full w-full object-cover" src={src} autoPlay loop muted playsInline aria-hidden="true" />
}

function Marquee({ items, direction }: { items: Tool[]; direction: 'left' | 'right' }) {
  return <div className="marquee-mask overflow-hidden" aria-label={items.map(item => item.name).join(', ')}>
    <div className={`flex w-max gap-2.5 ${direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}`}>
      {[...items, ...items].map((item, index) => <div key={`${item.name}-${index}`} className="liquid-glass flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/5 text-white/90 md:h-16 md:w-16" title={item.name} aria-hidden="true">
        {item.Icon ? <item.Icon size={27} strokeWidth={1.5} /> : <span className="text-xl font-semibold tracking-[-0.08em]">{item.initials}</span>}
      </div>)}
    </div>
  </div>
}

export default function App() {
  return <main className="flex min-h-screen flex-col bg-[#0a0a0a] px-4 py-6 text-white sm:px-6 sm:py-8 md:px-10 md:py-10 lg:h-screen lg:px-14">
    <header className="mb-7 flex flex-col gap-6 md:mb-9 md:flex-row md:items-start md:justify-between md:gap-10">
      <div className="max-w-3xl">
        <h1 className="text-[28px] font-normal leading-[1.15] tracking-tight sm:text-3xl md:text-4xl lg:text-[44px]">Hi, I'm RIYA!</h1>
        <p className="mt-3 max-w-3xl text-sm leading-[1.6] text-white/60 md:mt-4 md:text-[15px]">I'm a Video Editor &amp; Digital Content Creator, transforming ideas into engaging visual stories through creative editing, storytelling, and polished post-production. I work across news, documentaries, political campaigns, brand videos, and social media content.</p>
      </div>
      <a className="liquid-glass group inline-flex w-fit shrink-0 items-center gap-3 rounded-full px-5 py-2.5 text-sm text-white transition-colors hover:bg-white/10 sm:px-6 sm:py-3" href="mailto:riyaguptapro@gmail.com">Let's Work Together <ArrowUpRight size={16} strokeWidth={1.5} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
    </header>

    <section aria-label="Features" className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
      <article className="relative flex min-h-[560px] flex-col overflow-hidden rounded-2xl bg-black lg:min-h-0">
        <BackgroundVideo src={videos.background} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/95" />
        <div className="relative z-10 px-5 pt-6"><Label centered>My Background</Label></div>
        <div className="relative z-10 mt-auto px-5 pb-5 pt-24 sm:px-6 sm:pb-6">
          <div className="mb-4 h-px bg-white/25" />
          <div className="space-y-3.5">
            {experience.map((job, index) => <div className="grid grid-cols-[68px_10px_1fr] items-start gap-x-2.5 text-[11px] leading-[1.35] sm:grid-cols-[80px_10px_1fr]" key={job.place}>
              <span className={`pt-0.5 text-[9px] tracking-[0.08em] ${index === 0 ? 'text-white' : 'text-white/45'}`}>{job.when}</span>
              <Sparkles size={10} strokeWidth={1.5} className="mt-0.5 text-white/65" aria-hidden="true" />
              <div><div className="font-medium text-white/95">{job.role} <span className="font-normal text-white/55">· {job.place}</span></div>{job.detail && <div className="mt-0.5 text-[10px] text-white/50">{job.detail}</div>}</div>
            </div>)}
          </div>
        </div>
      </article>

      <div className="grid min-h-0 gap-4 md:gap-5 lg:grid-rows-[auto_1fr]">
        <article className="noise-overlay relative overflow-hidden rounded-2xl bg-[#324444] p-5 md:p-6">
          <div className="relative z-10"><Label>What I Do</Label>
            <h2 className="mt-7 max-w-[360px] text-[30px] font-normal leading-[1.08] tracking-[-0.045em] sm:text-[34px] lg:text-[clamp(26px,2.55vw,40px)]">Every frame has a story.<br />I make it worth watching.</h2>
            <p className="mt-4 max-w-sm text-[12px] leading-[1.55] text-white/65 md:text-[13px]">From fast-paced reels to documentaries, news content and promotional videos, I focus on creating clean edits with the right visual flow, pacing and storytelling.</p>
            <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-white/15 pt-5">{services.map(service => <div className="flex items-start gap-2 text-[10px] leading-[1.35] text-white/85 sm:text-[11px]" key={service}><Sparkles size={10} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-hidden="true" />{service}</div>)}</div>
          </div>
        </article>

        <article className="relative flex min-h-[315px] flex-col items-center justify-between overflow-hidden rounded-2xl bg-black px-4 py-6 md:min-h-[360px] lg:min-h-0">
          <BackgroundVideo src={videos.approach} />
          <div className="absolute inset-0 bg-black/45" />
          <div className="relative z-10"><Label centered>My Creative Approach</Label></div>
          <div className="relative z-10 flex flex-col items-center text-center"><h2 className="whitespace-nowrap text-5xl font-light tracking-[-0.07em] drop-shadow-lg sm:text-6xl md:text-7xl lg:text-[clamp(52px,5.65vw,88px)]">STORY FIRST.</h2><p className="mt-3 text-sm text-white/85">Edit with purpose.</p></div>
          <span className="relative z-10 text-[10px] tracking-[0.2em] text-white/70">VIDEO · EDITING · STORYTELLING</span>
        </article>
      </div>

      <div className="grid min-h-0 gap-4 md:col-span-2 md:gap-5 lg:col-span-1 lg:grid-rows-[1fr_auto]">
        <article className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl bg-black pb-7 pt-6 lg:min-h-0">
          <BackgroundVideo src={videos.tools} />
          <div className="absolute inset-0 bg-black/55" />
          <div className="relative z-10"><Label centered>Tools I Work With</Label></div>
          <div className="relative z-10 space-y-3.5"><Marquee items={firstRow} direction="left" /><Marquee items={secondRow} direction="right" /></div>
        </article>
        <article className="noise-overlay relative flex min-h-[240px] flex-col overflow-hidden rounded-2xl bg-[#324444] p-5 md:p-6">
          <div className="relative z-10 flex items-start justify-between gap-3"><Label>Reach Me</Label><a aria-label="Email Riya" href="mailto:riyaguptapro@gmail.com" className="liquid-glass flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-white/10"><ArrowUpRight size={17} strokeWidth={1.5} /></a></div>
          <div className="relative z-10 mt-7"><h2 className="text-[29px] leading-tight tracking-tight">Let's create something.</h2><a className="mt-4 block w-fit text-sm text-white/85 underline decoration-white/30 underline-offset-4 hover:decoration-white" href="mailto:riyaguptapro@gmail.com">riyaguptapro@gmail.com</a><a className="mt-2 block w-fit text-sm text-white/70 hover:text-white" href="tel:+917488393301">+91 74883 93301</a></div>
          <p className="relative z-10 mt-auto pt-8 text-[9px] tracking-[0.17em] text-white/60">AVAILABLE FOR PROFESSIONAL OPPORTUNITIES</p>
        </article>
      </div>
    </section>

    <footer className="mt-7 flex flex-col gap-2 border-t border-white/10 pt-4 text-[9px] tracking-[0.14em] text-white/40 sm:flex-row sm:justify-between md:mt-8"><span>© 2026 RIYA GUPTA. ALL RIGHTS RESERVED.</span><span>VIDEO EDITOR · DIGITAL CONTENT CREATOR</span></footer>
  </main>
}
