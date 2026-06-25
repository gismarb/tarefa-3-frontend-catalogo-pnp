/*
  Componente GraficoBarraSimples

  Este componente representa um gráfico simples de barras horizontais.
  Ele usa apenas JSX, TypeScript e classes do Bootstrap, sem bibliotecas externas.

  A ideia é simular uma visualização inicial de dados da PNP,
  mantendo o foco da atividade nos fundamentos de React:
  - componentização;
  - props;
  - tipagem com interface;
  - renderização dinâmica;
  - Bootstrap.
*/

/*
  Interface que define cada item do gráfico.

  Cada item possui:
  - rotulo: texto exibido para o usuário;
  - valor: percentual usado para definir o tamanho da barra;
  - destaque: indica se o item deve receber marcação visual especial.
*/
interface ItemGrafico {
  rotulo: string
  valor: number
  destaque?: boolean
}

/*
  Interface das props do componente.

  O componente recebe um título, uma descrição e uma lista de itens.
  Isso permite reutilizar o mesmo gráfico para diferentes indicadores.
*/
interface GraficoBarraSimplesProps {
  titulo: string
  descricao: string
  itens: ItemGrafico[]
}

/*
  Componente funcional React para renderizar barras horizontais.
*/
function GraficoBarraSimples({ titulo, descricao, itens }: GraficoBarraSimplesProps) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <div className="mb-4">
          <h3 className="h5 fw-bold section-title mb-2">
            {titulo}
          </h3>

          <p className="text-muted mb-0">
            {descricao}
          </p>
        </div>

        {/* 
          Renderização condicional:
          se não houver itens, exibe uma mensagem informativa.
          Caso contrário, renderiza as barras do gráfico.
        */}
        {itens.length === 0 ? (
          <div className="alert alert-warning mb-0">
            Nenhum dado disponível para exibição.
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {itens.map((item) => (
              <div key={item.rotulo}>
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="fw-semibold">
                    {item.rotulo}
                  </span>

                  <span className="small text-muted">
                    {item.valor}%
                  </span>
                </div>

                <div
                  className="progress"
                  role="progressbar"
                  aria-label={item.rotulo}
                  aria-valuenow={item.valor}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={`progress-bar ${
                      item.destaque ? 'bg-success' : 'bg-secondary'
                    }`}
                    style={{ width: `${item.valor}%` }}
                  >
                    {/* 
                      O texto interno só aparece quando a barra tem espaço suficiente.
                      Isso evita poluição visual em percentuais muito pequenos.
                    */}
                    {item.valor >= 35 && `${item.valor}%`}
                  </div>
                </div>

                {/* 
                  Renderização condicional:
                  quando o item recebe destaque, exibi um badge.
                */}
                {item.destaque && (
                  <span className="badge text-bg-success mt-2">
                    Indicador em destaque
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default GraficoBarraSimples
