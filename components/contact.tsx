import { MessageCircle, Mail } from "lucide-react"

export function Contact() {
  return (
    <section id="contato" className="py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="flex flex-col items-center text-center gap-6">
          <p className="text-sm font-mono font-semibold uppercase tracking-widest text-primary">
            Contato
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            {"Vamos conversar sobre seu próximo projeto?"}
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-muted-foreground lg:text-lg">
            {"Estou sempre aberto a novas oportunidades e parcerias. Entre em contato para discutir como posso ajudar a transformar a sua ideia em realidade."}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {/* WhatsApp */}
          <a
            href="https://wa.me/5569992126988?text=Ol%C3%A1!%20Vim%20pelo%20seu%20site.%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20um%20projeto%20de%20desenvolvimento%20ou%20design."
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 transition-all hover:border-[#25D366]/40 hover:bg-card/80"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#25D366]/10 transition-transform group-hover:scale-110">
              <MessageCircle className="h-7 w-7 text-[#25D366]" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-foreground">WhatsApp</p>
              <p className="mt-1 text-sm text-muted-foreground">{"Fale comigo diretamente"}</p>
            </div>
            <span className="mt-auto inline-flex items-center gap-1 rounded-full bg-[#25D366]/10 px-4 py-2 text-sm font-medium text-[#25D366] transition-all group-hover:bg-[#25D366]/20">
              {"Iniciar conversa"}
            </span>
          </a>

          {/* Email */}
          <a
            href="mailto:eservicesro00@gmail.com"
            className="group flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/40 hover:bg-card/80"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-transform group-hover:scale-110">
              <Mail className="h-7 w-7 text-primary" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-foreground">E-mail</p>
              <p className="mt-1 text-sm text-muted-foreground">eservicesro00@gmail.com</p>
            </div>
            <span className="mt-auto inline-flex items-center gap-1 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-all group-hover:bg-primary/20">
              Enviar e-mail
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
