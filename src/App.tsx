import { useState } from "react";
import { EmptyState } from "./components/EmptyState";
import { IndicadorCard } from "./components/IndicadorCard";
import { SearchBar } from "./components/SearchBar";
import { indicadoresIniciais } from "./data/indicadoresPNP";
import type { IndicadorPNP } from "./types/indicador";

function App() {
  // Estado responsável por armazenar a lista de indicadores exibidos no catálogo.
  // O useState permite que a interface seja atualizada automaticamente quando a lista mudar.
  const [indicadores] = useState<IndicadorPNP[]>(indicadoresIniciais);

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
                de dados TypeScript e podem ser filtrados pelo nome em tempo real.
              </p>
            </div>

            <div className="text-lg-end">
              <span className="badge text-bg-secondary fs-6">
                {indicadoresFiltrados.length} de {indicadores.length}{" "}
                indicadores
              </span>
            </div>
          </div>

          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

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