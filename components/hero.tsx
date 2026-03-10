import { ArrowDown, MessageCircle, Mail } from "lucide-react"

export function Hero() {
  return (
    <header className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(30,144,255,0.12)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(30,144,255,0.06)_0%,_transparent_50%)]" />

      <div className="relative mx-auto max-w-6xl px-6 pt-28 pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left column */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-primary/40 bg-secondary" aria-hidden="true">
                <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" className="h-8 w-8">
                  <rect x="6" y="10" width="52" height="38" rx="8" ry="8" fill="none" stroke="currentColor" className="text-primary" strokeWidth="3"/>
                  <rect x="28" y="52" width="8" height="2" rx="1" className="fill-primary"/>
                  <path d="M20 24h12m-9 6h7M36 24h10m-10 6h10" className="stroke-primary" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </span>
              <div>
                <p className="text-sm font-mono text-primary tracking-wide">Tech Flow</p>
                <p className="text-xs text-muted-foreground">Full Stack Developer & Designer</p>
              </div>
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              Transformo ideias em{" "}
              <span className="text-primary">{"experiências digitais"}</span>{" "}
              {"memoráveis"}
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-muted-foreground lg:text-lg">
              {"Desenvolvimento web completo e design moderno. Crio soluções que conectam marcas ao seu público com performance, acessibilidade e atenção a cada detalhe."}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projetos"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
              >
                Ver Projetos
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#contato"
                className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
                Entrar em Contato
              </a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-4 pt-4">
              <a href="https://wa.me/5569992126988?text=Ol%C3%A1!%20Vim%20pelo%20seu%20site.%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20um%20projeto%20de%20desenvolvimento%20ou%20design." target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-[#25D366]" aria-label="WhatsApp">
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href="mailto:eservicesro00@gmail.com" className="text-muted-foreground transition-colors hover:text-primary" aria-label="E-mail">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right column - Stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { number: "5+", label: "Anos de experiência" },
              { number: "50+", label: "Projetos entregues" },
              { number: "30+", label: "Clientes satisfeitos" },
              { number: "100%", label: "Comprometimento" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:bg-secondary"
              >
                <span className="text-3xl font-bold text-primary lg:text-4xl">
                  {stat.number}
                </span>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
