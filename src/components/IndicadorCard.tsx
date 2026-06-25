/*
  Componente IndicadorCard

  Este componente representa um card de resumo para indicadores do painel PNP.
  Ele foi criado para ser reutilizável, recebendo seus dados por props.

  Conceitos aplicados:
  - React com TypeScript;
  - JSX;
  - Props tipadas com interface;
  - Bootstrap para layout e estilização;
  - Renderização condicional para exibir o status do indicador.
*/

/*
  Tipo específico para o status do indicador.
*/
type StatusIndicador = 'atualizado' | 'parcial' | 'pendente'

/*
  Interface TypeScript das props do componente.

  Ela define quais dados o componente espera receber.
*/
interface IndicadorCardProps {
  titulo: string
  valor: string
  descricao: string
  status: StatusIndicador
}

/*
  Função auxiliar para definir a classe Bootstrap do badge
  de acordo com o status recebido.

  Essa lógica será usada na renderização condicional do componente.
*/
function obterClasseBadge(status: StatusIndicador): string {
  if (status === 'atualizado') {
    return 'text-bg-success'
  }

  if (status === 'parcial') {
    return 'text-bg-warning'
  }

  return 'text-bg-secondary'
}

/*
  Função auxiliar para definir o texto do badge
  exibido para o usuário.
*/
function obterTextoStatus(status: StatusIndicador): string {
  if (status === 'atualizado') {
    return 'Atualizado'
  }

  if (status === 'parcial') {
    return 'Parcial'
  }

  return 'Pendente'
}

/*
  Componente funcional React.

  As props são desestruturadas diretamente nos parâmetros da função,
  deixando o código mais limpo e próximo do exemplo trabalhado na aula (Youtube).
*/
function IndicadorCard({ titulo, valor, descricao, status }: IndicadorCardProps) {
  const classeBadge = obterClasseBadge(status)
  const textoStatus = obterTextoStatus(status)

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
          <h3 className="h6 fw-bold section-title mb-0">{titulo}</h3>

          {/* 
            Renderização condicional:
            o badge só é exibido se houver um status informado.
            Como o status é obrigatório na interface, ele sempre existirá,
            mas a condição demonstra o conceito pedido na atividade.
          */}
          {status && (
            <span className={`badge ${classeBadge}`}>
              {textoStatus}
            </span>
          )}
        </div>

        <p className="display-6 fw-bold mb-2">{valor}</p>

        <p className="text-muted mb-0">
          {descricao}
        </p>
      </div>
    </div>
  )
}

export default IndicadorCard
