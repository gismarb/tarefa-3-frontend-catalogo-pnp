interface EmptyStateProps {
  searchTerm: string;
}

// Componente exibido quando a busca não encontra nenhum indicador.
// Ele atende ao requisito de tratar visualmente o caso de lista filtrada vazia.
export function EmptyState({ searchTerm }: EmptyStateProps) {
  return (
    <div className="alert alert-warning border-0 shadow-sm" role="alert">
      <h3 className="h5 fw-bold">Nenhum indicador encontrado</h3>

      <p className="mb-0">
        Não existe indicador cadastrado que corresponda ao termo{" "}
        <strong>&quot;{searchTerm}&quot;</strong>. Tente buscar por outro nome.
      </p>
    </div>
  );
}