import Order from '../models/Order.js';
import { calculateOrderMilestones } from '../utils/dateUtils.js';

function generateOrderId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 4; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `HS-${code}`;
}

/**
 * Crear un nuevo pedido (Checkout)
 */
export async function createOrder(req, res) {
    try {
        const { customerName, items, total } = req.body;

        if (!customerName || !items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ error: 'Nombre de cliente e ítems son requeridos.' });
        }

        const createdAt = new Date();
        const orderId = generateOrderId();

        const newOrder = await Order.create({
            orderId,
            customerName,
            status: 'REVISADO',
            items,
            total: Number(total) || 0,
            dates: calculateOrderMilestones(createdAt)
        });

        res.status(201).json(newOrder);
    } catch (error) {
        console.error('Error al crear orden:', error);
        res.status(500).json({ error: 'Error al procesar el pedido.' });
    }
}

/**
 * Consultar pedido por orderId (ej: HS-JK8L)
 */
export async function getOrderById(req, res) {
    try {
        const { orderId } = req.params;

        const order = await Order.findOne({
            $or: [
                { orderId: orderId.toUpperCase() },
                { _id: orderId }
            ]
        });

        if (!order) {
            return res.status(404).json({ error: 'Pedido no encontrado.' });
        }

        res.json(order);
    } catch (error) {
        console.error('Error al obtener pedido:', error);
        res.status(500).json({ error: 'Error al consultar el pedido.' });
    }
}

/**
 * Listar todos los pedidos (Administrador)
 */
export async function getAllOrdersAdmin(req, res) {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        console.error('Error al listar pedidos de admin:', error);
        res.status(500).json({ error: 'Error al obtener la lista de pedidos.' });
    }
}

/**
 * Actualizar el estado logístico de un pedido (Administrador)
 */
export async function updateOrderStatusAdmin(req, res) {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const validStatuses = ['REVISADO', 'EMPACADO', 'ENVIADO', 'ENTREGADO'];
        if (!status || !validStatuses.includes(status.toUpperCase())) {
            return res.status(400).json({ error: `Estado inválido. Valores permitidos: ${validStatuses.join(', ')}` });
        }

        const order = await Order.findOneAndUpdate(
            { $or: [{ orderId: id.toUpperCase() }, { _id: id }] },
            { status: status.toUpperCase() },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({ error: 'Pedido no encontrado.' });
        }

        res.json(order);
    } catch (error) {
        console.error('Error al actualizar estado del pedido:', error);
        res.status(500).json({ error: 'Error al actualizar el pedido.' });
    }
}
