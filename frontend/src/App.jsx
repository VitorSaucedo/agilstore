import React, { useState, useEffect } from 'react';
import { productApi } from './services/api';
import ProductForm from './components/ProductForm';
import ProductTable from './components/ProductTable';

function App() {
  const [produtos, setProdutos] = useState([]);
  const [busca, setBusca] = useState(''); // Estado para o termo de pesquisa
  const [produtoParaEditar, setProdutoParaEditar] = useState(null); // Estado para gerenciar o modo de edição

  /**
   * Sincroniza o estado local com os dados remotos da API.
   * Centralizamos a busca para garantir consistência após operações de escrita.
   */
  const carregarProdutos = async () => {
    try {
      const { data } = await productApi.list();
      setProdutos(data);
    } catch (err) {
      console.error("Falha na comunicação com a API:", err);
    }
  };

  // Inicializa o inventário no ciclo de vida de montagem do componente
  useEffect(() => {
    carregarProdutos();
  }, []);

  /**
   * Orquestra a persistência de dados. 
   * Identifica se deve realizar um 'POST' (novo) ou 'PUT' (edição) com base no estado atual.
   */
  const handleSave = async (dados) => {
    try {
      if (produtoParaEditar) {
        await productApi.update(produtoParaEditar.id, dados);
        setProdutoParaEditar(null); // Sai do modo de edição após sucesso
      } else {
        await productApi.create(dados);
      }
      await carregarProdutos(); // Revalidação de dados
    } catch (err) {
      alert("Erro ao persistir os dados do produto.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Deseja realmente excluir este produto?")) {
      try {
        await productApi.delete(id);
        await carregarProdutos(); // Garante integridade da listagem após remoção
      } catch (err) {
        alert("Não foi possível remover o item selecionado.");
      }
    }
  };

  /**
   * Lógica de Busca: Filtra a lista em tempo real por ID exato ou parte do nome.
   */
  const produtosFiltrados = produtos.filter(p => 
    p.id.toString().includes(busca) || 
    p.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-gray-50 p-4 md:p-10">
      <div className="max-w-5xl mx-auto"> 
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-blue-900">AgilStore</h1>
          <p className="text-gray-500">Gestão Automatizada de Inventário</p>
        </header>

        {/* Interface de busca global */}
        <div className="mb-6">
          <label htmlFor="busca" className="block text-sm font-medium text-gray-700 mb-1">Buscar Produto (ID ou Nome)</label>
          <input 
            id="busca"
            type="text" 
            placeholder="Digite o ID ou o nome do produto..." 
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <ProductForm 
          onSubmit={handleSave} 
          produtoParaEditar={produtoParaEditar}
          onCancel={() => setProdutoParaEditar(null)} 
        />
        
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Estoque Atual</h2>
        
        {/* Feedback visual para buscas sem resultado */}
        {produtosFiltrados.length === 0 ? (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 text-yellow-700 rounded shadow-sm">
            Nenhum produto encontrado para o termo "{busca}".
          </div>
        ) : (
          <ProductTable 
            produtos={produtosFiltrados} 
            onDelete={handleDelete} 
            onEdit={(p) => setProdutoParaEditar(p)}
          />
        )}
      </div>
    </div>
  );
}

export default App;