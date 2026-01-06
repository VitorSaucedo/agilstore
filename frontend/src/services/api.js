import axios from 'axios';

/**
 * Configuração centralizada do cliente HTTP.
 * O uso de uma instância do Axios permite definir configurações globais,
 * como a baseURL, facilitando a troca de ambientes (dev/prod) em um único local.
 */
const api = axios.create({
  baseURL: 'http://localhost:3001/api'
});

/**
 * Abstração das chamadas de API.
 * Este objeto encapsula a lógica de comunicação com o backend, permitindo que os
 * componentes React consumam os dados sem conhecer detalhes da implementação do protocolo HTTP.
 */
export const productApi = {
  // Recupera a listagem completa de produtos do inventário
  list: () => api.get('/produtos'),

  // Persiste um novo produto no banco de dados
  create: (data) => api.post('/produtos', data),

  // Atualiza informações de um produto existente com base no ID
  update: (id, data) => api.put(`/produtos/${id}`, data),

  // Remove permanentemente um produto do registro
  delete: (id) => api.delete(`/produtos/${id}`)
};