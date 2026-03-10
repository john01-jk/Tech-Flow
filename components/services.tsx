import { Globe, PenTool, ShoppingCart } from "lucide-react"

const services = [
  {
    icon: Globe,
    title: "Criação de Sites",
    description:
      "Sites responsivos, rápidos e otimizados para SEO. Desde landing pages até plataformas completas que representam a identidade da sua marca com excelência.",
    techs: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
  },
  {
    icon: PenTool,
    title: "Design UI/UX",
    description:
      "Prototipagem e design de interfaces focados em usabilidade, acessibilidade e conversão. Cada detalhe visual pensado para encantar o usuário.",
    techs: ["Figma", "Design System", "Prototipagem", "Branding"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Online",
    description:
      "Lojas virtuais completas com checkout seguro, gestão de produtos, pagamentos integrados e painel administrativo para você gerenciar tudo.",
    techs: ["Shopify", "Stripe", "Next.js", "Supabase"],
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-24 bg-secondary/50">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-mono font-semibold uppercase tracking-widest text-primary">
            {"Serviços"}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            {"Soluções completas para sua presença digital"}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground lg:text-lg">
            {"Do conceito ao deploy, ofereço um conjunto completo de serviços para levar seu projeto ao próximo nível."}
          </p>
        </div>

        {/* Services grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-7 transition-all hover:border-primary/30 hover:shadow-[0_0_40px_rgba(30,144,255,0.06)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {service.techs.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
