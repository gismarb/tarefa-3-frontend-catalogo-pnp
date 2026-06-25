// Interface de props do componente de busca.
// O componente recebe o valor atual digitado e uma função para avisar o App quando o texto mudar.
interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export function SearchBar({ searchTerm, onSearchChange }: SearchBarProps) {
  return (
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-body">
        <label htmlFor="searchTerm" className="form-label fw-semibold">
          Buscar indicador pelo nome
        </label>

        <input
          id="searchTerm"
          type="search"
          className="form-control form-control-lg"
          placeholder="Digite o nome do indicador..."
          value={searchTerm}
          // O evento onChange captura a digitação do usuário em tempo real.
          // A cada alteração, a função recebida por props atualiza o estado no componente App.
          onChange={(event) => onSearchChange(event.target.value)}
        />

        <p className="text-muted small mt-2 mb-0">
          A lista é filtrada automaticamente pelo nome do indicador.
        </p>
      </div>
    </div>
  );
}