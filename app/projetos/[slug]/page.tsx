import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import { notFound } from "next/navigation"
import { projects, getProjectBySlug } from "@/lib/projects-data"

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return { title: "Projeto não encontrado" }
  return {
    title: `${project.title} — Tech Flow`,
    description: project.description,
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-5">
          <Link
            href="/#projetos"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar aos projetos
          </Link>
        </div>
      </header>

      {/* Hero do projeto */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Info */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
                  {project.category}
                </span>
                <span className="text-sm text-muted-foreground">{project.year}</span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
                {project.title}
              </h1>

              <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">
                {project.longDescription}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {project.techs.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-medium text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-4">
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Cliente:</span>{" "}
                  {project.client}
                </p>
              </div>
            </div>

            {/* Imagem principal */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-secondary">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Destaques */}
      <section className="border-t border-border bg-card py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-10 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Destaques do projeto
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {project.highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-4 rounded-xl border border-border bg-background p-6"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-foreground">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Imagem detalhe */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-10 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Detalhes da interface
          </h2>
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-secondary">
            <Image
              src={project.detailImage}
              alt={`${project.title} — detalhe`}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-card py-16 lg:py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance">
            {"Gostou deste projeto?"}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {"Entre em contato para conversarmos sobre como posso ajudar no seu próximo projeto."}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/5569992126988?text=Ol%C3%A1!%20Vim%20pelo%20seu%20site.%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20um%20projeto%20de%20desenvolvimento%20ou%20design."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 text-sm font-semibold text-[#ffffff] transition-opacity hover:opacity-90"
            >
              Falar no WhatsApp
            </a>
            <Link
              href="/#projetos"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-8 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Ver outros projetos
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
