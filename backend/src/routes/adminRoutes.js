import { Router } from 'express';
import { verifyToken, requireAdmin } from '../middleware/authMiddleware.js';
import {
    getAllCollectionsAdmin,
    createCollection,
    updateCollection,
    deleteCollection
} from '../controllers/collectionsController.js';
import {
    getAllOrdersAdmin,
    updateOrderStatusAdmin
} from '../controllers/ordersController.js';

const router = Router();

// Proteger todas las rutas de este módulo con token JWT y rol ADMIN
router.use(verifyToken, requireAdmin);

// Colecciones (Admin)
router.get('/collections', getAllCollectionsAdmin);
router.post('/collections', createCollection);
router.put('/collections/:id', updateCollection);
router.delete('/collections/:id', deleteCollection);

// Pedidos (Admin)
router.get('/orders', getAllOrdersAdmin);
router.patch('/orders/:id/status', updateOrderStatusAdmin);

export default router;
