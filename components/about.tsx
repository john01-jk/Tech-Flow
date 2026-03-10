import { Code2, Palette, Zap, Users } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "Desenvolvimento Web",
    description:
      "Domino tecnologias modernas para criar sites e plataformas robustas e escaláveis.",
  },
  {
    icon: Palette,
    title: "Design de Interface",
    description:
      "Crio interfaces intuitivas e elegantes, focadas na melhor experiência do usuário.",
  },
  {
    icon: Zap,
    title: "Performance",
    description:
      "Otimização de velocidade e carregamento para manter seus usuários engajados.",
  },
  {
    icon: Users,
    title: "Colaboração",
    description:
      "Trabalho próximo ao cliente, transformando ideias em produtos reais de forma ágil.",
  },
]

export function About() {
  return (
    <section id="sobre" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-mono font-semibold uppercase tracking-widest text-primary">
            Sobre
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            {"Desenvolvedor e designer apaixonado por criar experiências digitais de impacto"}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground lg:text-lg">
            {"Com mais de 5 anos de experiência, combino habilidades técnicas com sensibilidade visual para entregar projetos que vão além do esperado. Da ideação ao deploy, cuido de cada etapa com dedicação."}
          </p>
        </div>

        {/* Highlights grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:bg-secondary"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
