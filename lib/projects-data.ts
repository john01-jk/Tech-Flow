export interface Project {
  slug: string
  title: string
  description: string
  longDescription: string
  image: string
  detailImage: string
  techs: string[]
  client: string
  year: string
  category: string
  highlights: string[]
}

export const projects: Project[] = [
  {
    slug: "dashboard-ecommerce",
    title: "Dashboard E-Commerce",
    description:
      "Painel administrativo completo para gestão de loja virtual com analytics em tempo real, gestão de pedidos e estoque.",
    longDescription:
      "Desenvolvi um painel administrativo completo para uma loja virtual, com foco em proporcionar uma experiência intuitiva para o gestor do negócio. O dashboard apresenta métricas de vendas em tempo real, gráficos interativos de desempenho, gestão completa de pedidos com acompanhamento de status, controle de estoque com alertas automáticos e relatórios exportáveis. A interface foi projetada para ser responsiva e de fácil navegação, permitindo que o cliente gerencie toda a operação de qualquer dispositivo.",
    image: "/images/project-1.jpg",
    detailImage: "/images/project-1-detail.jpg",
    techs: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    client: "Loja Digital BR",
    year: "2024",
    category: "E-Commerce",
    highlights: [
      "Painel de analytics com dados em tempo real",
      "Gestão completa de pedidos e estoque",
      "Relatórios exportáveis em PDF e Excel",
      "Interface 100% responsiva",
    ],
  },
  {
    slug: "saas-landing-page",
    title: "SaaS Landing Page",
    description:
      "Página de lançamento para produto SaaS com design moderno, animações fluidas e otimização de conversão.",
    longDescription:
      "Criei uma landing page de alto impacto para o lançamento de um produto SaaS, com foco total em conversão. O design moderno inclui seções de hero com animações suaves, demonstração interativa do produto, comparativo de planos com integração direta ao Stripe para checkout, depoimentos de clientes e formulário de captura de leads. Cada detalhe foi otimizado para performance e SEO, garantindo carregamento ultrarrápido e excelente posicionamento nos buscadores.",
    image: "/images/project-2.jpg",
    detailImage: "/images/project-2-detail.jpg",
    techs: ["React", "Framer Motion", "Stripe", "Vercel"],
    client: "CloudTask",
    year: "2024",
    category: "Landing Page",
    highlights: [
      "Animações fluidas com Framer Motion",
      "Checkout integrado com Stripe",
      "Otimização completa de SEO",
      "Taxa de conversão 35% acima da média",
    ],
  },
  {
    slug: "loja-virtual-moda",
    title: "Loja Virtual de Moda",
    description:
      "E-commerce completo com catálogo de produtos, carrinho de compras, checkout integrado e painel de gestão.",
    longDescription:
      "Desenvolvi uma loja virtual completa para uma marca de moda, desde o catálogo de produtos até o checkout. O projeto inclui um sistema de filtragem avançada por categoria, tamanho e cor, carrinho de compras persistente, integração com gateway de pagamento, cálculo automático de frete, painel administrativo para gestão de produtos e pedidos, e um design elegante que valoriza as peças da marca. A loja foi construída com foco em performance e experiência mobile-first.",
    image: "/images/project-3.jpg",
    detailImage: "/images/project-3-detail.jpg",
    techs: ["Next.js", "Shopify", "Stripe", "Tailwind CSS"],
    client: "Atelier Moda",
    year: "2023",
    category: "E-Commerce",
    highlights: [
      "Catálogo com filtros avançados",
      "Checkout seguro com Stripe",
      "Cálculo automático de frete",
      "Design mobile-first responsivo",
    ],
  },
  {
    slug: "portal-imobiliario",
    title: "Portal Imobiliário",
    description:
      "Plataforma de listagem de imóveis com busca avançada, mapa interativo e sistema de agendamento de visitas.",
    longDescription:
      "Criei uma plataforma completa de listagem de imóveis para uma imobiliária, com busca avançada por localização, preço, tipo de imóvel e características. O portal conta com mapa interativo para visualização geográfica dos imóveis, galerias de fotos em alta resolução, tours virtuais, sistema de agendamento de visitas integrado com calendário, painel para corretores gerenciarem suas listagens e área do cliente para acompanhar interações. O design limpo e profissional transmite confiança e facilita a navegação.",
    image: "/images/project-4.jpg",
    detailImage: "/images/project-4-detail.jpg",
    techs: ["Next.js", "Mapbox", "Prisma", "AWS"],
    client: "Nova Imóveis",
    year: "2023",
    category: "Plataforma Web",
    highlights: [
      "Mapa interativo com Mapbox",
      "Sistema de agendamento de visitas",
      "Painel para corretores",
      "Galeria de fotos em alta resolução",
    ],
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
