import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react'
import { CREDENTIALS, EMAIL } from '@/data'
import { cn, isMac, scrollToId } from '@/lib/utils'
import DevCard from './DevCard'
import Terminal from './Terminal'

export default function Hero() {
  const mod = isMac() ? '⌘' : 'Ctrl'
  const featuredCredential = CREDENTIALS.find((credential) => credential.name === 'AWS Certified Solutions Architect – Associate')

  return (
    <section id="top" className="relative px-4 pb-16 pt-24 sm:px-6 sm:pt-32 lg:px-8 lg:pb-24 lg:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="rise inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent/10 py-1.5 pl-3 pr-4 text-sm font-medium text-foreground">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-2" />
            </span>
            Open to new opportunities
          </p>

          <h1 className="rise mt-5 text-[clamp(3rem,8.5vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]" style={{ '--d': '60ms' } as React.CSSProperties}>
            <span className="block">Vaishnav</span>
            <span className="block text-muted-foreground">Jois</span>
          </h1>

          <p className="rise mt-6 max-w-xl text-xl leading-snug text-foreground sm:text-2xl" style={{ '--d': '120ms' } as React.CSSProperties}>
            Cloud operations &amp; open source
          </p>

          <p className="rise mt-3 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg" style={{ '--d': '140ms' } as React.CSSProperties}>
            AWS infrastructure, Linux troubleshooting and cloud automation. Learning Terraform and exploring Azure and Google Cloud.
          </p>

          {featuredCredential && (
            <a
              href={featuredCredential.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rise mt-4 inline-flex min-h-11 items-center gap-3 rounded-lg text-sm font-medium text-foreground hover:text-accent"
              style={{ '--d': '160ms' } as React.CSSProperties}
            >
              <img src={featuredCredential.src} alt="" width="36" height="36" className="h-9 w-9 shrink-0 object-contain" />
              <span>{featuredCredential.name}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="sr-only"> (verify on Credly, opens in a new tab)</span>
            </a>
          )}

          <div className="rise mt-6 flex flex-wrap items-center gap-3" style={{ '--d': '180ms' } as React.CSSProperties}>
            <a
              href="#certifications"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('certifications')
              }}
              className={cn(
                'group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-background',
                'bg-accent shadow-lg shadow-accent/25',
                'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-accent/40 hover:brightness-110',
              )}
            >
              View certifications
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/60 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Get in touch
            </a>
          </div>

          <p className="rise mt-6 hidden text-xs text-muted-foreground md:block" style={{ '--d': '220ms' } as React.CSSProperties}>
            Tip: press{' '}
            <kbd className="rounded-md border border-border bg-muted px-1.5 py-0.5 text-[11px] font-medium text-foreground">{mod}</kbd>{' '}
            <kbd className="rounded-md border border-border bg-muted px-1.5 py-0.5 text-[11px] font-medium text-foreground">K</kbd> to jump anywhere.
          </p>

          <div className="rise mt-7 max-w-xl" style={{ '--d': '260ms' } as React.CSSProperties}>
            <Terminal />
          </div>
        </div>

        <div className="rise lg:col-span-5" style={{ '--d': '120ms' } as React.CSSProperties}>
          <DevCard />
        </div>
      </div>
    </section>
  )
}
