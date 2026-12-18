import { ArrowUpRight, Images } from "lucide-react";
import { caminhoMini, caminhoTela, type Projeto } from "../data/projetos";

// ============================================================
//  Um projeto na vitrine: prévia (abre a galeria) + texto
// ============================================================

interface ProjetoVitrineProps {
  projeto: Projeto;
  numero: number;
  invertido: boolean;
  onAbrirGaleria: (indiceTela: number) => void;
}

export default function ProjetoVitrine({ projeto, numero, invertido, onAbrirGaleria }: ProjetoVitrineProps) {
  const capa = projeto.telas[0];
  const extras = projeto.telas.slice(1, 4);
  const restantes = projeto.telas.length - 1 - extras.length;

  return (
    <article className={`vitrine${invertido ? " vitrine--invertida" : ""}`} data-reveal>
      <div className="vitrine-midia">
        <button className="vitrine-capa" onClick={() => onAbrirGaleria(0)} aria-label={`Abrir galeria do ${projeto.nome}`}>
          <div className="janela-barra" aria-hidden="true">
            <span className="janela-pontos">
              <i /> <i /> <i />
            </span>
            <span className="janela-endereco">{capa.titulo}</span>
          </div>
          <div className="vitrine-capa-img">
            <img src={caminhoTela(projeto, capa)} alt={capa.titulo} loading="lazy" decoding="async" />
            <span className="vitrine-capa-cta">
              <Images size={16} /> Ver galeria · {projeto.telas.length} telas
            </span>
          </div>
        </button>

        <div className="vitrine-miniaturas">
          {extras.map((t, i) => (
            <button key={t.arquivo} className="vitrine-mini" onClick={() => onAbrirGaleria(i + 1)} title={t.titulo}>
              <img src={caminhoMini(projeto, t)} alt={t.titulo} loading="lazy" decoding="async" />
              {i === extras.length - 1 && restantes > 0 && <span className="vitrine-mini-mais">+{restantes}</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="vitrine-texto">
        <div className="vitrine-meta">
          <span className="vitrine-numero">{String(numero).padStart(2, "0")}</span>
          <span className="vitrine-contexto">{projeto.contexto}</span>
        </div>

        <h3 className="vitrine-nome">{projeto.nome}</h3>
        <div className="vitrine-sub">
          <span className="vitrine-tipo">{projeto.tipo}</span>
          <span className="status">
            <span className="status-ponto" aria-hidden="true" />
            {projeto.status}
          </span>
        </div>

        <p className="vitrine-resumo">{projeto.resumo}</p>

        <ul className="vitrine-destaques">
          {projeto.destaques.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

        <div className="stack-row">
          {projeto.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>

        <button className="link-seta" onClick={() => onAbrirGaleria(0)}>
          Explorar as telas <ArrowUpRight size={16} />
        </button>
      </div>
    </article>
  );
}
