import { InventoryRepository } from '../repository/inventoryRepository.js';

export class InventoryService {
    constructor() {

        this.products = InventoryRepository.read();
    }

    /**
     * Valida e registra um novo produto.
     * Implementa a regra de negócio de impedimento de valores negativos e campos mandatórios.
     */
    adicionar(dados) {
        if (!dados.nome || !dados.categoria || dados.quantidade < 0 || dados.preco < 0) {
            throw new Error("Dados inválidos. Verifique as restrições de campos obrigatórios e valores positivos.");
        }

        const novoProduto = {
            id: Date.now(), // Estratégia de ID único baseada em timestamp.
            nome: dados.nome,
            categoria: dados.categoria,
            quantidade: parseInt(dados.quantidade),
            preco: parseFloat(dados.preco)
        };

        this.products.push(novoProduto);
        InventoryRepository.save(this.products);
        return novoProduto;
    }

    /**
     * Recupera produtos com suporte a filtros e ordenação dinâmica.
     * Esta lógica permite que o frontend/consumidor personalize a visualização sem alterar o estado global.
     */
    listar(filtroCat = null, ordenacao = 'nome') {
        let lista = [...this.products];
        
        if (filtroCat) {
            lista = lista.filter(p => p.categoria.toLowerCase().includes(filtroCat.toLowerCase()));
        }

        return lista.sort((a, b) => {
            if (typeof a[ordenacao] === 'string') {
                return a[ordenacao].localeCompare(b[ordenacao]);
            }
            return a[ordenacao] - b[ordenacao];
        });
    }

    /**
     * Atualiza um recurso existente via 'Partial Update'.
     * Realiza o merge entre os dados atuais e as novas entradas, garantindo a tipagem correta.
     */
    atualizar(id, novosDados) {
        const index = this.products.findIndex(p => p.id === id);
        if (index === -1) return false;

        this.products[index] = { 
            ...this.products[index], 
            ...novosDados,
            quantidade: novosDados.quantidade !== undefined ? parseInt(novosDados.quantidade) : this.products[index].quantidade,
            preco: novosDados.preco !== undefined ? parseFloat(novosDados.preco) : this.products[index].preco
        };

        InventoryRepository.save(this.products);
        return true;
    }

    /**
     * Remove um produto garantindo a integridade do estado e sincronização com a persistência.
     */
    excluir(id) {
        const existe = this.products.some(p => p.id === id);
        if (!existe) return false;

        this.products = this.products.filter(p => p.id !== id);
        InventoryRepository.save(this.products);
        return true;
    }
}