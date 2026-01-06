import { InventoryService } from '../services/inventoryService.js';

const service = new InventoryService();

export const productController = {
    /**
     * Gerencia a listagem de produtos.
     * Extrai filtros e critérios de ordenação da Query String para processamento no serviço.
     */
    getAll: (req, res) => {
        const { filtro, ordem } = req.query;
        const produtos = service.listar(filtro, ordem);
        res.json(produtos);
    },

    /**
     * Processa a entrada de novos dados para criação de registros.
     * Retorna o status 201 (Created) em caso de sucesso, conforme convenção para novos recursos.
     */
    create: (req, res) => {
        try {
            const novo = service.adicionar(req.body);
            res.status(201).json(novo);
        } catch (error) {
            // Captura erros de validação da camada de serviço e retorna status 400 (Bad Request)
            res.status(400).json({ message: error.message });
        }
    },

    /**
     * Gerencia a atualização parcial ou total de um produto.
     * Garante a conversão do parâmetro de rota (ID) para o tipo numérico esperado pelo sistema.
     */
    update: (req, res) => {
        const id = Number(req.params.id);
        const sucesso = service.atualizar(id, req.body);
        
        if (sucesso) {
            res.status(200).json({ message: "Produto atualizado com sucesso" });
        } else {
            res.status(404).json({ message: "Recurso não encontrado para o ID fornecido" });
        }
    },

    /**
     * Remove um item do inventário.
     * Retorna status 204 (No Content) em caso de sucesso, indicando que a operação 
     * foi concluída sem necessidade de retorno de dados no corpo da resposta.
     */
    remove: (req, res) => {
        const id = Number(req.params.id);
        const sucesso = service.excluir(id);
        
        if (sucesso) {
            res.status(204).send(); 
        } else {
            res.status(404).json({ message: "Produto não encontrado" });
        }
    }
};