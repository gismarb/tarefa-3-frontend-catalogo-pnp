import { useState } from "react";
import { IndicadorCard } from "./components/IndicadorCard";
import { indicadoresIniciais } from "./data/indicadoresPNP";
import type { IndicadorPNP } from "./types/indicador";

function App() {
  // Estado responsável por armazenar a lista de indicadores exibidos no catálogo.
  // O useState permite que a interface seja atualizada automaticamente quando a lista mudar.
  const [indicadores] = useState<IndicadorPNP[]>(indicadoresIniciais);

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
                de dados TypeScript.
              </p>
            </div>

            <div className="text-lg-end">
              <span className="badge text-bg-secondary fs-6">
                {indicadores.length} indicadores
              </span>
            </div>
          </div>

          <div className="row g-4">
            {indicadores.map((indicador) => (
              // O map() transforma cada objeto do array em um componente visual.
              // A prop key usa o id único do indicador para ajudar o React a controlar a lista.
              <div className="col-12 col-md-6 col-xl-3" key={indicador.id}>
                <IndicadorCard indicador={indicador} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;