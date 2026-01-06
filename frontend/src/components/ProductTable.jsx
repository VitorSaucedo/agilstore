import React from 'react';

export default function ProductTable({ produtos, onDelete, onEdit }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
      <table className="w-full text-left">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="p-4 text-gray-700">ID</th>
            <th className="p-4 text-gray-700">Nome</th>
            <th className="p-4 text-gray-700">Categoria</th>
            <th className="p-4 text-gray-700 text-center">Qtd</th>
            <th className="p-4 text-gray-700">Preço</th>
            <th className="p-4 text-gray-700 text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          {/* Mapeamento da lista garantindo performance através do ID único como chave */}
          {produtos.map((p) => (
            <tr key={p.id} className="border-b hover:bg-gray-50 transition-colors">
              <td className="p-4 text-xs text-gray-400 font-mono">{p.id}</td>
              <td className="p-4 font-semibold text-gray-800">{p.nome}</td>
              <td className="p-4 text-gray-600">{p.categoria}</td>
              <td className="p-4 text-center text-gray-800 font-medium">{p.quantidade}</td>
              <td className="p-4 text-gray-800">R$ {Number(p.preco).toFixed(2)}</td>
              <td className="p-4">
                <div className="flex gap-2 justify-center">
                  <button 
                    onClick={() => onEdit(p)}
                    className="bg-blue-100 text-blue-600 px-3 py-1.5 rounded-md hover:bg-blue-200 transition font-medium text-sm"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => onDelete(p.id)}
                    className="bg-red-100 text-red-600 px-3 py-1.5 rounded-md hover:bg-red-200 transition font-medium text-sm"
                  >
                    Excluir
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}