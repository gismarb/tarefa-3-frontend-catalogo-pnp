import IndicadorCard from './components/IndicadorCard'
import GraficoBarraSimples from './components/GraficoBarraSimples'

function App() {
  /*
    Dados simulados da aplicação.

    Como o TCC ainda está em fase inicial, os dados abaixo não vêm de API
    nem de banco de dados. Eles representam uma possível estrutura futura
    de dados consolidados da Plataforma Nilo Peçanha.
  */
  const matriculasPorModalidade = [
    { rotulo: 'Técnico', valor: 78, destaque: true },
    { rotulo: 'Graduação', valor: 52 },
    { rotulo: 'Pós-graduação', valor: 24 },
  ]

  const qualidadeTratamentoDados = [
    { rotulo: 'Ingestão', valor: 85, destaque: true },
    { rotulo: 'Tratamento', valor: 68 },
    { rotulo: 'Consolidação', valor: 46 },
    { rotulo: 'Disponibilização', valor: 32 },
  ]

  const indicadoresPorEixo = [
    { rotulo: 'Eficiência acadêmica', valor: 64, destaque: true },
    { rotulo: 'Permanência estudantil', valor: 57 },
    { rotulo: 'Oferta educacional', valor: 73 },
    { rotulo: 'Gestão de dados', valor: 41 },
  ]

  return (
    <div className="app-page">
      {/* 
        Cabeçalho principal da aplicação.

        A paleta de cores segue a mesma identidade visual da Landing Page TCC,
        usando verde escuro institucional e verde Bootstrap como apoio.
      */}
      <header className="app-header py-5">
        <div className="container">
          <span className="badge app-header-badge mb-3">
            Protótipo experimental
          </span>

          <h1 className="display-5 fw-bold mb-3">
            Painel PNP <span className="text-accent">Analytics</span>
          </h1>

          <p className="lead mb-0">
            Visualização experimental de indicadores relacionados à Plataforma Nilo Peçanha.
          </p>
        </div>
      </header>

      {/* 
        Conteúdo principal da aplicação.

        Nesta área, o App.tsx organiza a tela e envia dados simulados
        para os componentes reutilizáveis por meio de props.
      */}
      <main className="app-content">
        <div className="container py-5">
          <div className="mb-4">
            <h2 className="section-title h4 fw-bold mb-2">
              Indicadores experimentais
            </h2>

            <p className="text-muted mb-0">
              Dados simulados para demonstrar componentização, props tipadas,
              JSX, Bootstrap e renderização condicional.
            </p>
          </div>

          <div className="row g-4 mb-5">
            <div className="col-12 col-md-4">
              <IndicadorCard
                titulo="Matrículas analisadas"
                valor="12.840"
                descricao="Total experimental de matrículas consideradas no painel."
                status="atualizado"
              />
            </div>

            <div className="col-12 col-md-4">
              <IndicadorCard
                titulo="Cursos consolidados"
                valor="46"
                descricao="Quantidade simulada de cursos após tratamento dos dados."
                status="parcial"
              />
            </div>

            <div className="col-12 col-md-4">
              <IndicadorCard
                titulo="Bases integradas"
                valor="3"
                descricao="Fontes de dados previstas para integração no projeto."
                status="pendente"
              />
            </div>
          </div>

          <div className="mb-4">
            <h2 className="section-title h4 fw-bold mb-2">
              Visualizações do painel
            </h2>

            <p className="text-muted mb-0">
              Gráficos simples criados com JSX e Bootstrap para representar possíveis análises futuras.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-12 col-lg-4">
              <GraficoBarraSimples
                titulo="Matrículas por modalidade"
                descricao="Distribuição simulada de matrículas por tipo de oferta educacional."
                itens={matriculasPorModalidade}
              />
            </div>

            <div className="col-12 col-lg-4">
              <GraficoBarraSimples
                titulo="Etapas do pipeline de dados"
                descricao="Percentual experimental de evolução das etapas do tratamento dos dados."
                itens={qualidadeTratamentoDados}
              />
            </div>

            <div className="col-12 col-lg-4">
              <GraficoBarraSimples
                titulo="Indicadores por eixo"
                descricao="Representação simulada de agrupamentos analíticos do futuro painel."
                itens={indicadoresPorEixo}
              />
            </div>
          </div>
        </div>
      </main>

      {/* 
        Rodapé simples da aplicação, estrutura objetiva.
      */}
      <footer className="app-footer text-center py-3">
        <small>
          Tarefa 2 - FrontEnd | Especialização em Desenvolvimento Web e Mobile
        </small>
      </footer>
    </div>
  )
}

export default App
