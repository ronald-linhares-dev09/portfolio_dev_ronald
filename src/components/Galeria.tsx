import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { caminhoMini, caminhoTela, type Projeto } from "../data/projetos";

// ============================================================
//  Galeria em tela cheia
//  - Teclado: ← → navegam, Esc fecha
//  - Toque: deslizar para os lados navega
//  - Trava a rolagem da página enquanto está aberta
// ============================================================

interface GaleriaProps {
  projeto: Projeto;
  inicial: number;
  onFechar: () => void;
}

const DURACAO_SAIDA = 200; // ms — precisa bater com a animação .galeria.is-saindo no CSS
const DISTANCIA_SWIPE = 50; // px mínimos para considerar um deslize

export default function Galeria({ projeto, inicial, onFechar }: GaleriaProps) {
  const [indice, setIndice] = useState(inicial);
  const [direcao, setDirecao] = useState<1 | -1>(1);
  const [saindo, setSaindo] = useState(false);

  const botaoFechar = useRef<HTMLButtonElement>(null);
  const miniaturas = useRef<(HTMLButtonElement | null)[]>([]);
  const inicioToque = useRef<number | null>(null);

  const total = projeto.telas.length;
  const tela = projeto.telas[indice];

  const irPara = useCallback(
    (novo: number, dir: 1 | -1) => {
      setDirecao(dir);
      setIndice((novo + total) % total); // circular: depois da última volta à primeira
    },
    [total],
  );

  const proxima = useCallback(() => irPara(indice + 1, 1), [indice, irPara]);
  const anterior = useCallback(() => irPara(indice - 1, -1), [indice, irPara]);

  const fechar = useCallback(() => {
    setSaindo(true);
    window.setTimeout(onFechar, DURACAO_SAIDA);
  }, [onFechar]);

  // Teclado
  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowRight") proxima();
      if (e.key === "ArrowLeft") anterior();
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [fechar, proxima, anterior]);

  // Trava a rolagem do fundo e devolve o foco ao fechar
  useEffect(() => {
    const focoAnterior = document.activeElement as HTMLElement | null;
    const larguraBarra = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${larguraBarra}px`; // evita o "pulo" quando a barra some
    botaoFechar.current?.focus();
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      focoAnterior?.focus();
    };
  }, []);

  // Mantém a miniatura ativa visível e pré-carrega as vizinhas
  useEffect(() => {
    miniaturas.current[indice]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    [indice + 1, indice - 1].forEach((i) => {
      const t = projeto.telas[(i + total) % total];
      new Image().src = caminhoTela(projeto, t);
    });
  }, [indice, projeto, total]);

  const aoTocar = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") inicioToque.current = e.clientX;
  };
  const aoSoltar = (e: React.PointerEvent) => {
    if (inicioToque.current === null) return;
    const delta = e.clientX - inicioToque.current;
    inicioToque.current = null;
    if (delta > DISTANCIA_SWIPE) anterior();
    if (delta < -DISTANCIA_SWIPE) proxima();
  };

  return (
    <div
      className={`galeria${saindo ? " is-saindo" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={`Galeria do projeto ${projeto.nome}`}
    >
      <header className="galeria-topo">
        <div className="galeria-titulo">
          <span className="galeria-projeto">{projeto.nome}</span>
          <span className="galeria-contador">
            {String(indice + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
        <div className="galeria-acoes">
          <a
            className="galeria-icone"
            href={caminhoTela(projeto, tela)}
            target="_blank"
            rel="noreferrer"
            title="Abrir imagem em tamanho real"
            aria-label="Abrir imagem em tamanho real"
          >
            <Maximize2 size={18} />
          </a>
          <button ref={botaoFechar} className="galeria-icone" onClick={fechar} aria-label="Fechar galeria">
            <X size={22} />
          </button>
        </div>
      </header>

      <div
        className="galeria-palco"
        onClick={(e) => e.target === e.currentTarget && fechar()}
        onPointerDown={aoTocar}
        onPointerUp={aoSoltar}
      >
        <button className="galeria-seta galeria-seta--esq" onClick={anterior} aria-label="Tela anterior">
          <ChevronLeft size={26} />
        </button>

        <figure
          key={indice}
          className={`galeria-janela ${direcao === 1 ? "vem-da-direita" : "vem-da-esquerda"}`}
        >
          <div className="janela-barra" aria-hidden="true">
            <span className="janela-pontos">
              <i /> <i /> <i />
            </span>
            <span className="janela-endereco">{tela.titulo}</span>
          </div>
          <img className="galeria-img" src={caminhoTela(projeto, tela)} alt={tela.titulo} draggable={false} />
        </figure>

        <button className="galeria-seta galeria-seta--dir" onClick={proxima} aria-label="Próxima tela">
          <ChevronRight size={26} />
        </button>
      </div>

      <footer className="galeria-rodape">
        <div className="galeria-legenda" key={indice} aria-live="polite">
          <h3>{tela.titulo}</h3>
          <p>{tela.descricao}</p>
        </div>

        <div className="galeria-miniaturas">
          {projeto.telas.map((t, i) => (
            <button
              key={t.arquivo}
              ref={(el) => {
                miniaturas.current[i] = el;
              }}
              className={`galeria-mini${i === indice ? " is-ativa" : ""}`}
              onClick={() => irPara(i, i > indice ? 1 : -1)}
              aria-label={`Ver ${t.titulo}`}
              aria-current={i === indice}
            >
              <img src={caminhoMini(projeto, t)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}
