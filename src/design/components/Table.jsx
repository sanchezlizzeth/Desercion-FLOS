/**
 * Tabla en escritorio y lista de tarjetas en movil.
 * Responsive: en pantallas pequeñas se muestra como tarjetas.
 */
export function Table({ columnas = [], datos = [], renderFila, renderVacio }) {
  const tieneDatos = datos && datos.length > 0;

  return (
    <>
      {/* Escritorio: tabla */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="border-b border-border">
              {columnas.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wider"
                >
                  {col.label}
                </th>
              ))}
              {renderFila ? (
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Acciones
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {tieneDatos ? (
              datos.map((fila) => (
                <tr key={fila.id} className="hover:bg-primary-50 transition-colors">
                  {columnas.map((col) => (
                    <td key={col.key} className="px-4 py-3 text-text-primary">
                      {col.render ? col.render(fila) : fila[col.key]}
                    </td>
                  ))}
                  {renderFila ? (
                    <td className="px-4 py-3">
                      <div className="flex gap-2">{renderFila(fila)}</div>
                    </td>
                  ) : null}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columnas.length + (renderFila ? 1 : 0)}
                  className="px-4 py-8 text-center text-text-muted"
                >
                  {renderVacio || "No hay registros disponibles."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Movil: lista de tarjetas */}
      {tieneDatos ? (
        <div className="space-y-3 sm:hidden">
          {datos.map((fila) => (
            <div key={fila.id} className="bg-surface border border-border rounded-xl p-4 shadow-sutil">
              <div className="space-y-2">
                {columnas.map((col) => (
                  <div key={col.key} className="flex justify-between items-baseline">
                    <span className="text-xs text-text-muted uppercase tracking-wider">
                      {col.label}
                    </span>
                    <span className="text-sm font-medium text-text-primary">
                      {col.render ? col.render(fila) : fila[col.key]}
                    </span>
                  </div>
                ))}
                {renderFila && (
                  <div className="flex gap-2 mt-3">
                    {renderFila(fila)}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
}
