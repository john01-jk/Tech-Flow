export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border" aria-hidden="true">
            <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5">
              <rect x="6" y="10" width="52" height="38" rx="8" ry="8" fill="none" stroke="currentColor" className="text-primary" strokeWidth="3"/>
              <rect x="28" y="52" width="8" height="2" rx="1" className="fill-primary"/>
              <path d="M20 24h12m-9 6h7M36 24h10m-10 6h10" className="stroke-primary" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </span>
          <span className="text-sm font-semibold text-foreground">Tech Flow</span>
        </div>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground">
          {new Date().getFullYear()} Tech Flow. Todos os direitos reservados.
        </p>

        {/* Back to top */}
        <a
          href="#"
          className="text-xs text-muted-foreground transition-colors hover:text-primary"
        >
          Voltar ao topo
        </a>
      </div>
    </footer>
  )
}
