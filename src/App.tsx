import { useState } from "react";
import { EmptyState } from "./components/EmptyState";
import { IndicadorCard } from "./components/IndicadorCard";
import { SearchBar } from "./components/SearchBar";
import { indicadoresIniciais } from "./data/indicadoresPNP";
import type { IndicadorPNP } from "./types/indicador";

const indicadoresSimulados: IndicadorPNP[] = [
  {
    id: 5,
    nome: "Taxa de Permanência",
    eixo: "Gestão Educacional",
    categoria: "Indicador de Permanência",
    descricao:
      "Indicador simulado para analisar a permanência dos estudantes ao longo do percurso acadêmico.",
    fonte: "Plataforma Nilo Peçanha",
  },
  {
    id: 6,
    nome: "Taxa de Evasão",
    eixo: "Gestão Educacional",
    categoria: "Indicador de Permanência",
    descricao:
      "Indicador simulado para apoiar a análise de estudantes que interromperam o vínculo com o curso.",
    fonte: "Plataforma Nilo Peçanha",
  },
  {
    id: 7,
    nome: "Relação Candidato por Vaga",
    eixo: "Acesso",
    categoria: "Indicador de Demanda",
    descricao:
      "Indicador simulado para comparar a quantidade de candidatos inscritos com o número de vagas ofertadas.",
    fonte: "Plataforma Nilo Peçanha",
  },
];

function App() {
  // Estado responsável por armazenar a lista de indicadores exibidos no catálogo.
  // O useState permite que a interface seja atualizada automaticamente quando a lista mudar.
  const [indicadores, setIndicadores] =
    useState<IndicadorPNP[]>(indicadoresIniciais);

  // Estado responsável por armazenar o texto digitado pelo usuário na busca.
  // Cada alteração nesse estado provoca uma nova renderização da interface.
  const [searchTerm, setSearchTerm] = useState("");

  // A busca é normalizada com trim() e toLowerCase() para evitar falhas
  // causadas por espaços extras ou diferença entre letras maiúsculas e minúsculas.
  const normalizedSearchTerm = searchTerm.trim().toLowerCase();

  // O filter() cria uma nova lista contendo apenas os indicadores cujo nome
  // contém o texto digitado. A busca foi limitada ao campo nome para manter
  // o comportamento mais objetivo e fácil de compreender pelo usuário.
  const indicadoresFiltrados = indicadores.filter((indicador) =>
    indicador.nome.toLowerCase().includes(normalizedSearchTerm)
  );

  // Verifica quais indicadores simulados ainda não foram adicionados ao estado.
  // Isso evita repetição de cards quando o usuário clica várias vezes no botão.
  const indicadoresPendentes = indicadoresSimulados.filter(
    (indicadorSimulado) =>
      !indicadores.some((indicador) => indicador.id === indicadorSimulado.id)
  );

  const possuiIndicadorPendente = indicadoresPendentes.length > 0;

  // Função executada pelo evento onClick do botão.
  // Ela adiciona o próximo indicador simulado disponível e atualiza o estado
  // criando uma nova versão do array, preservando a imutabilidade no React.
  function adicionarIndicador() {
    const proximoIndicador = indicadoresPendentes[0];

    if (!proximoIndicador) {
      return;
    }

    setIndicadores((listaAtual) => [...listaAtual, proximoIndicador]);
  }

  return (
    <main className="bg-light min-vh-100">
      <section className="py-5 bg-primary text-white">
        <div className="container">
          <p className="text-uppercase fw-semibold mb-2">
            Plataforma Nilo Peçanha
          </p>

          <h1 className="display-5 fw-bold mb-3">
            Catálogo Dinâmico de Indicadores PNP
          </h1>

          <p className="lead mb-0">
            Interface experimental para visualizar indicadores educacionais
            relacionados ao TCC, aplicando React, TypeScript, Bootstrap,
            renderização dinâmica e gerenciamento de estado.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="d-flex flex-column flex-lg-row justify-content-between gap-3 mb-4">
            <div>
              <h2 className="h3 fw-bold mb-2">Indicadores disponíveis</h2>

              <p className="text-muted mb-0">
                Os cards abaixo são gerados automaticamente a partir de um array
                de dados TypeScript e podem ser filtrados pelo nome em tempo
                real.
              </p>
            </div>

            <div className="d-flex flex-column align-items-lg-end gap-2">
              <span className="badge text-bg-secondary fs-6">
                {indicadoresFiltrados.length} de {indicadores.length}{" "}
                indicadores
              </span>

              <button
                type="button"
                className="btn btn-primary"
                // O onClick conecta o clique do usuário à função que altera o estado da lista.
                onClick={adicionarIndicador}
                disabled={!possuiIndicadorPendente}
              >
                {possuiIndicadorPendente
                  ? "Adicionar indicador simulado"
                  : "Todos os indicadores foram adicionados"}
              </button>
            </div>
          </div>

          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

          {indicadoresFiltrados.length === 0 ? (
            <EmptyState searchTerm={searchTerm} />
          ) : (
            <div className="row g-4">
              {indicadoresFiltrados.map((indicador) => (
                // O map() transforma cada objeto filtrado em um componente visual.
                // A prop key usa o id único do indicador para ajudar o React a controlar a lista.
                <div className="col-12 col-md-6 col-xl-3" key={indicador.id}>
                  <IndicadorCard indicador={indicador} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;