// ============================================================
//  Dados dos projetos — tudo que aparece na vitrine e na galeria
//  Para adicionar uma tela: coloque o .webp em public/projetos/<pasta>/
//  e a miniatura em public/projetos/<pasta>/mini/ com o mesmo nome.
// ============================================================

export interface Tela {
  arquivo: string; // nome do arquivo sem extensão
  titulo: string;
  descricao: string;
}

export interface Projeto {
  id: string;
  pasta: string; // pasta dentro de public/projetos
  nome: string;
  tipo: string;
  contexto: string;
  status: string;
  resumo: string;
  destaques: string[];
  stack: string[];
  telas: Tela[];
}

export const caminhoTela = (p: Projeto, t: Tela) => `/projetos/${p.pasta}/${t.arquivo}.webp`;
export const caminhoMini = (p: Projeto, t: Tela) => `/projetos/${p.pasta}/mini/${t.arquivo}.webp`;

export const projetos: Projeto[] = [
  {
    id: "outbox",
    pasta: "outbox",
    nome: "Outbox Canecas",
    tipo: "Sistema de gestão · ERP",
    contexto: "Empresa de canecas personalizadas",
    status: "Em produção · evolução contínua",
    resumo:
      "Substituiu a planilha de uma empresa de canecas personalizadas por um sistema que controla clientes, estoque, pedidos e a precificação de cada produto.",
    destaques: [
      "Pedidos com baixa de estoque transacional e snapshot de preço, custo e taxa no momento da venda: o histórico financeiro não muda com reajustes.",
      "Precificação com custo montado por insumos e taxa de perda, margem, markup e simulador de preço por forma de pagamento.",
      "Clientes classificados automaticamente (Lead, Fidelizado, Premium) pelos pedidos entregues.",
      "Regras de negócio editáveis pela própria empresa: taxas da maquininha, estoque mínimo por demanda e faixas de classificação.",
      "Decisões de arquitetura registradas em ADRs e migrations versionadas com Alembic.",
    ],
    stack: ["React", "TypeScript", "FastAPI", "SQLAlchemy", "Alembic", "PostgreSQL", "Supabase", "Railway"],
    telas: [
      {
        arquivo: "novo-pedido",
        titulo: "Novo pedido",
        descricao:
          "Itens com o estoque disponível de cada modelo e cesta de presente vinculada à caneca escolhida. O resumo recalcula o total a cada alteração.",
      },
      {
        arquivo: "novo-pedido-pagamento",
        titulo: "Pagamento e desconto",
        descricao:
          "Forma de pagamento e parcelas definem a taxa repassada ao cliente. O desconto é informado em % e gravado em reais pelo backend.",
      },
      {
        arquivo: "pedidos",
        titulo: "Pedidos do mês",
        descricao:
          "Filtro por ano e mês feito no backend, contadores por status e fluxo em produção → produzido → entregue. Nomes de clientes ocultados.",
      },
      {
        arquivo: "clientes",
        titulo: "Clientes",
        descricao:
          "Tabela no estilo cartão fidelidade: a classificação é calculada pelo número de pedidos entregues. Nomes de clientes ocultados.",
      },
      {
        arquivo: "produtos",
        titulo: "Produtos e estoque",
        descricao:
          "Cards com foto do modelo (Supabase Storage), preço e quantidade colorida conforme o estoque mínimo da faixa de demanda: verde acima, dourado abaixo, vinho zerado.",
      },
      {
        arquivo: "precificacao",
        titulo: "Precificação",
        descricao:
          "Custo de cada produto montado a partir dos insumos e da taxa de perda, com lucro, margem, markup e alerta de margem mínima.",
      },
      {
        arquivo: "precificacao-simulador",
        titulo: "Simulador de preço",
        descricao:
          "Lucro, margem e markup de um preço hipotético, o preço necessário para uma margem alvo e o valor final em cada forma de pagamento.",
      },
      {
        arquivo: "config-taxas",
        titulo: "Configurações · taxas",
        descricao:
          "Taxas da maquininha editáveis pela empresa. Pedidos já criados mantêm a taxa do dia da venda.",
      },
      {
        arquivo: "config-demanda",
        titulo: "Configurações · demanda",
        descricao:
          "Estoque mínimo por faixa de demanda, que define a cor de alerta de cada produto no estoque.",
      },
      {
        arquivo: "config-classificacao",
        titulo: "Configurações · classificação",
        descricao:
          "Mínimo de pedidos entregues para cada classificação de cliente, com a ordem entre as faixas validada no backend (Lead fixo em 0).",
      },
    ],
  },
  {
    id: "selah",
    pasta: "selah",
    nome: "Selah",
    tipo: "Controladoria estratégica · CRM",
    contexto: "Consultoria financeira",
    status: "Em produção · evolução contínua",
    resumo:
      "Plataforma que reúne CRM, diagnóstico empresarial e previsão de receita para uma consultoria de controladoria estratégica.",
    destaques: [
      "Diagnóstico com questionário de 7 pilares estratégicos e índices calculados de maturidade (IMS) e de conexão entre áreas (ICS).",
      "Pipeline comercial por estágio, da prospecção ao contrato, com gestão de contratos.",
      "Dashboard com receita mensal, receita anual projetada, taxa de conversão e previsão dos próximos 6 meses.",
      "Relatórios em PDF e exportação para Excel.",
    ],
    stack: ["React", "TypeScript", "FastAPI", "Supabase", "Pandas"],
    telas: [
      {
        arquivo: "dashboard",
        titulo: "Dashboard de resultados",
        descricao:
          "Receita mensal e anual projetada a partir dos contratos ativos, taxa de conversão e clientes por estágio.",
      },
      {
        arquivo: "pipeline",
        titulo: "Pipeline de vendas",
        descricao:
          "Negociações em andamento, receita potencial e contratos fechados no mês, com o fechamento de contrato a partir do card do cliente. Dados fictícios.",
      },
      {
        arquivo: "clientes",
        titulo: "Carteira de clientes",
        descricao: "Busca por cliente ou empresa e filtro por estágio do funil. Dados fictícios.",
      },
      {
        arquivo: "questionario",
        titulo: "Questionário de diagnóstico",
        descricao:
          "Avaliação por pilar, com pergunta principal e perguntas de validação, que alimentam os índices IMS e ICS.",
      },
    ],
  },
  {
    id: "fincontrol",
    pasta: "fincontrol",
    nome: "FinControl",
    tipo: "Finanças pessoais",
    contexto: "Produto próprio",
    status: "Em produção · evolução contínua",
    resumo:
      "Webapp que transforma faturas de cartão em análises de gastos por mês, categoria e forma de pagamento.",
    destaques: [
      "Importação de faturas em CSV, tratadas e categorizadas com Pandas.",
      "Histórico de despesas de cada usuário usado como base para categorizar novos lançamentos.",
      "Metas de gasto e análises por mês, categoria e cartão.",
      "Multiusuário com autenticação JWT e planos Básico e PRO. Em roadmap: LLM como camada final de categorização.",
    ],
    stack: ["React", "TypeScript", "FastAPI", "Supabase", "Pandas"],
    telas: [
      {
        arquivo: "dashboards",
        titulo: "Visão geral",
        descricao: "Evolução do total gasto por mês e despesas de cada categoria mês a mês.",
      },
      {
        arquivo: "add",
        titulo: "Nova despesa",
        descricao: "Lançamento manual com tipo e método de pagamento, além da importação de faturas.",
      },
      {
        arquivo: "categoria",
        titulo: "Gastos por categoria",
        descricao: "Total acumulado da categoria e sua evolução mês a mês.",
      },
      {
        arquivo: "mensal",
        titulo: "Visão mensal",
        descricao: "Distribuição dos gastos por cartão e ranking das categorias do mês.",
      },
    ],
  },
  {
    id: "eleev",
    pasta: "eleev",
    nome: "Eleev",
    tipo: "E-commerce · moda fitness",
    contexto: "Cliente freelance",
    status: "Em produção",
    resumo:
      "Site próprio para uma marca de moda fitness, integrado ao catálogo e ao checkout da Nuvemshop.",
    destaques: [
      "Integração via OAuth que consome o catálogo da Nuvemshop e o apresenta no design próprio da marca.",
      "Disponibilidade de estoque por tamanho refletida visualmente em cada peça.",
      "Busca com sugestões, navegação por categoria e vitrine em carrossel.",
      "Serverless functions na Vercel, em produção para cliente real.",
    ],
    stack: ["React", "Vite", "CSS Modules", "API Nuvemshop", "Vercel"],
    telas: [
      {
        arquivo: "categoria",
        titulo: "Categoria",
        descricao: "Listagem de peças por categoria com os dados vindos da Nuvemshop.",
      },
      {
        arquivo: "busca",
        titulo: "Busca",
        descricao: "Sugestões de peças enquanto o usuário digita.",
      },
      {
        arquivo: "carroselpecas",
        titulo: "Vitrine",
        descricao: "Carrossel de peças em destaque na página inicial.",
      },
      {
        arquivo: "pecaindividual",
        titulo: "Página da peça",
        descricao:
          "Tamanhos disponíveis, preço e parcelamento. A compra segue para o checkout da Nuvemshop.",
      },
    ],
  },
];

export const skills: Record<string, string[]> = {
  Backend: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Pandas"],
  Frontend: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router"],
  "Infra & Ferramentas": ["Supabase", "Vercel", "Railway", "Git", "REST APIs"],
};
