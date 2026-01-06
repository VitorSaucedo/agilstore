import React, { useState, useEffect } from 'react';

export default function ProductForm({ onSubmit, produtoParaEditar, onCancel }) {
  const initialState = { nome: '', categoria: '', quantidade: 0, preco: 0 };
  const [produto, setProduto] = useState(initialState);

  // Sincroniza o formulário com o item selecionado para edição
  useEffect(() => {
    if (produtoParaEditar) {
      setProduto(produtoParaEditar);
    } else {
      setProduto(initialState);
    }
  }, [produtoParaEditar]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validação de regras de negócio antes do envio à API
    if (produto.quantidade < 0 || produto.preco < 0) {
      alert("Quantidade e preço não podem assumir valores negativos.");
      return;
    }

    onSubmit(produto);
    setProduto(initialState);
  };

  const inputStyle = "w-full border border-gray-300 p-2.5 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition shadow-sm";
  const labelStyle = "block mb-1 text-sm font-medium text-gray-700";

  return (
    <form 
      onSubmit={handleSubmit} 
      className={`p-8 rounded-xl shadow-lg mb-10 border-2 transition-all ${
        produtoParaEditar ? 'border-blue-400 bg-blue-50' : 'border-gray-100 bg-white'
      }`}
    >
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
        {produtoParaEditar ? `Editando: ${produtoParaEditar.nome}` : 'Cadastrar Novo Produto'}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="nome" className={labelStyle}>Nome do Produto</label>
          <input
            id="nome"
            type="text"
            className={inputStyle}
            value={produto.nome}
            onChange={(e) => setProduto({...produto, nome: e.target.value})}
            required
          />
        </div>

        <div>
          <label htmlFor="categoria" className={labelStyle}>Categoria</label>
          <input
            id="categoria"
            type="text"
            className={inputStyle}
            value={produto.categoria}
            onChange={(e) => setProduto({...produto, categoria: e.target.value})}
            required
          />
        </div>

        <div>
          <label htmlFor="quantidade" className={labelStyle}>Quantidade em Estoque</label>
          <input
            id="quantidade"
            type="number"
            min="0"
            className={inputStyle}
            value={produto.quantidade}
            onChange={(e) => setProduto({...produto, quantidade: e.target.value})}
            required
          />
        </div>

        <div>
          <label htmlFor="preco" className={labelStyle}>Preço Unitário (R$)</label>
          <input
            id="preco"
            type="number"
            step="0.01"
            min="0"
            className={inputStyle}
            value={produto.preco}
            onChange={(e) => setProduto({...produto, preco: e.target.value})}
            required
          />
        </div>
      </div>

      <div className="mt-8 flex gap-4 justify-end">
        {/* Permite ao usuário abortar a edição e retornar ao modo de cadastro */}
        {produtoParaEditar && (
          <button 
            type="button" 
            onClick={onCancel}
            className="bg-gray-400 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-500 transition shadow-md"
          >
            Cancelar
          </button>
        )}
        <button 
          type="submit" 
          className={`font-bold py-2 px-8 rounded-lg transition shadow-md ${
            produtoParaEditar ? 'bg-orange-500 hover:bg-orange-600' : 'bg-blue-600 hover:bg-blue-700'
          } text-white`}
        >
          {produtoParaEditar ? 'Salvar Alterações' : '➕ Adicionar ao Estoque'}
        </button>
      </div>
    </form>
  );
}