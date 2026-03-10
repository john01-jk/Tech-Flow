const technologies = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "PostgreSQL", category: "Backend" },
  { name: "MongoDB", category: "Backend" },
  { name: "Figma", category: "Design" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "DevOps" },
  { name: "Git", category: "DevOps" },
]

export function TechStack() {
  return (
    <section className="py-24 bg-secondary/50">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-mono font-semibold uppercase tracking-widest text-primary">
            Tecnologias
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Stack de Desenvolvimento
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
            {"Ferramentas e tecnologias que utilizo para criar soluções modernas e performáticas."}
          </p>
        </div>

        {/* Tech pills */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="group flex items-center gap-3 rounded-full border border-border bg-card px-5 py-3 transition-all hover:border-primary/40 hover:bg-secondary"
            >
              <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                {tech.name}
              </span>
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                {tech.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
