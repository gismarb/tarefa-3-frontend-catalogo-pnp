import type { IndicadorPNP } from "../types/indicador";

// Interface de props do componente.
// Ela fica separada da interface de dados para deixar claro o que o componente recebe.
interface IndicadorCardProps {
  indicador: IndicadorPNP;
}

export function IndicadorCard({ indicador }: IndicadorCardProps) {
  return (
    <article className="card h-100 shadow-sm border-0">
      <div className="card-body d-flex flex-column">
        <span className="badge text-bg-primary align-self-start mb-3">
          {indicador.categoria}
        </span>

        <h3 className="h5 card-title">{indicador.nome}</h3>

        <p className="text-muted small mb-2">
          <strong>Eixo:</strong> {indicador.eixo}
        </p>

        <p className="card-text flex-grow-1">{indicador.descricao}</p>

        <p className="text-muted small mb-0">
          <strong>Fonte:</strong> {indicador.fonte}
        </p>
      </div>
    </article>
  );
}