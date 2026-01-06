import { Router } from 'express';
import { productController } from '../controllers/productController.js';

/**
 * Instância do roteador do Express.
 * Utilizamos o Router para modularizar as rotas da aplicação, permitindo que
 * este arquivo gerencie exclusivamente os endpoints do recurso 'produtos'.
 */
const router = Router();

// Recupera a listagem (suporta filtros e ordenação via Query Params)
router.get('/', productController.getAll);

// Registra um novo produto no inventário
router.post('/', productController.create);

// Atualiza um produto existente (identificado via parâmetro de rota :id)
router.put('/:id', productController.update);

// Remove um produto do sistema (identificado via parâmetro de rota :id)
router.delete('/:id', productController.remove);

/**
 * Exportação do roteador para montagem no servidor principal (server.js).
 * Esta abordagem facilita o versionamento futuro da API (ex: /api/v1/produtos).
 */
export default router;