import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import "./App.css";
import fotoRonald from "./assets/ronald.jpg";
import Galeria from "./components/Galeria";
import ProjetoVitrine from "./components/ProjetoVitrine";
import { projetos, skills } from "./data/projetos";

// ============================================================
//  Portfólio — Ronald Linhares Assis
// ============================================================

interface GaleriaAberta {
  projeto: number;
  tela: number;
}

const etapas = [
  {
    titulo: "Entendo o processo",
    texto:
      "Antes do código, mapeio como o negócio funciona hoje: planilhas, fluxos, exceções e o que precisa ficar no histórico.",
  },
  {
    titulo: "Modelo regras e dados",
    texto:
      "Regras de negócio viram validações no backend e decisões documentadas, para o sistema ser confiável e fácil de explicar.",
  },
  {
    titulo: "Entrego e evoluo",
    texto:
      "Coloco em uso real cedo e sigo melhorando a partir do retorno de quem usa o sistema no dia a dia.",
  },
];

const contatos = [
  { rotulo: "E-mail", href: "mailto:ronald.assis.dev09@gmail.com", icone: <Mail size={17} />, destaque: true },
  { rotulo: "WhatsApp", href: "https://wa.me/5544997177332", icone: <MessageCircle size={17} />, destaque: true },
  { rotulo: "LinkedIn", href: "https://linkedin.com/in/ronald-linhares-assis", icone: <ArrowUpRight size={17} /> },
  { rotulo: "GitHub", href: "https://github.com/ronald-linhares-dev09", icone: <ArrowUpRight size={17} /> },
];

// Revela os blocos com data-reveal quando entram na tela
function useRevelarAoRolar() {
  useEffect(() => {
    const alvos = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visivel");
            observador.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    alvos.forEach((a) => observador.observe(a));
    return () => observador.disconnect();
  }, []);
}

export default function App() {
  const [galeria, setGaleria] = useState<GaleriaAberta | null>(null);
  useRevelarAoRolar();

  return (
    <>
      <div className="page">
        {/* NAV */}
        <nav className="nav">
          <a href="#topo" className="mark-mold" aria-label="Início">
            <span className="nav-mark">RA</span>
          </a>
          <div className="nav-links">
            <a href="#projetos" className="nav-link">Projetos</a>
            <a href="#sobre" className="nav-link">Sobre</a>
            <a href="#contato" className="nav-link nav-link--cta">Contato</a>
          </div>
        </nav>

        {/* HERO */}
        <header className="hero" id="topo">
          <div className="hero-text">
            <span className="eyebrow">Desenvolvedor full-stack · Python + React</span>
            <h1 className="h1">
              Transformo processos de negócio em <em>software</em> inteligente e eficiente
            </h1>
            <p className="hero-sub">
              Sistemas de gestão, integrações e painéis financeiros sob medida: do levantamento das regras de
              negócio ao deploy, com evolução contínua depois da entrega.
            </p>
            <div className="hero-ctas">
              <a href="#projetos" className="btn-primary">Ver projetos</a>
              <a href="#contato" className="btn-ghost">Entrar em contato</a>
            </div>

            <dl className="hero-provas">
              <div>
                <dt>4</dt>
                <dd>sistemas em produção</dd>
              </div>
              <div>
                <dt>Ponta a ponta</dt>
                <dd>banco, API, interface e deploy</dd>
              </div>
              <div>
                <dt>Uso real</dt>
                <dd>negócios reais usando no dia a dia</dd>
              </div>
            </dl>
          </div>

          <div className="hero-img-wrap">
            <img src={fotoRonald} alt="Ronald Linhares Assis" className="hero-img" />
          </div>
        </header>

        {/* PROJETOS */}
        <section id="projetos" className="section">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Projetos</span>
            <h2 className="h2">Software resolvendo problemas reais</h2>
            <p className="section-lead">
              Cada projeto nasceu de um processo que existia em planilha, papel ou num sistema genérico. Clique nas
              telas para ver os detalhes.
            </p>
          </div>

          <div className="vitrines">
            {projetos.map((p, i) => (
              <ProjetoVitrine
                key={p.id}
                projeto={p}
                numero={i + 1}
                invertido={i % 2 === 1}
                onAbrirGaleria={(tela) => setGaleria({ projeto: i, tela })}
              />
            ))}
          </div>
        </section>

        {/* SOBRE */}
        <section id="sobre" className="section">
          <div className="sobre-grid">
            <div data-reveal>
              <span className="eyebrow">Sobre</span>
              <h2 className="h2">Código a serviço do negócio</h2>
              <p className="p">
                Me chamo <strong>Ronald Linhares Assis</strong> e construo soluções que resolvem problemas reais de
                negócio. Para mim, programar é automatizar o operacional e liberar as pessoas para o que importa:
                pensar e decidir.
              </p>
              <p className="p">
                Desenvolvo sistemas de gestão (ERP), integrações com bancos de dados e plataformas de e-commerce
                como a Nuvemshop, e mantenho produtos próprios na área de finanças. Minha base é{" "}
                <strong>Python/FastAPI + PostgreSQL</strong> no backend e <strong>React/TypeScript</strong> no
                frontend.
              </p>
            </div>

            <div className="skills-box" data-reveal>
              {Object.entries(skills).map(([grupo, itens]) => (
                <div key={grupo} className="skill-group">
                  <h4 className="skill-title">{grupo}</h4>
                  <div className="skill-chips">
                    {itens.map((s) => (
                      <span key={s} className="skill-chip">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
              <p className="transversal">Autenticação e autorização com JWT aplicadas em todos os projetos.</p>
            </div>
          </div>

          <ol className="etapas" data-reveal>
            {etapas.map((e, i) => (
              <li key={e.titulo} className="etapa">
                <span className="etapa-num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="etapa-titulo">{e.titulo}</h3>
                <p className="etapa-texto">{e.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* CONTATO */}
        <section id="contato" className="contato" data-reveal>
          <span className="eyebrow">Contato</span>
          <h2 className="h2">Vamos conversar</h2>
          <p className="contato-lead">
            Aberto a projetos freelance e a oportunidades de trabalho. Se você tem um processo que pode virar
            software, me conte como ele funciona hoje.
          </p>
          <div className="contato-links">
            {contatos.map((c) => (
              <a
                key={c.rotulo}
                href={c.href}
                className={`contato-link${c.destaque ? " contato-link--destaque" : ""}`}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
              >
                {c.icone}
                {c.rotulo}
              </a>
            ))}
          </div>
          <footer className="footer">© {new Date().getFullYear()} Ronald Linhares Assis · Cianorte, PR</footer>
        </section>
      </div>

      {galeria && (
        <Galeria
          projeto={projetos[galeria.projeto]}
          inicial={galeria.tela}
          onFechar={() => setGaleria(null)}
        />
      )}
    </>
  );
}
