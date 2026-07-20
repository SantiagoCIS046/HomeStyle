import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './src/routes/authRoutes.js';
import collectionsRoutes from './src/routes/collectionsRoutes.js';
import ordersRoutes from './src/routes/ordersRoutes.js';
import adminRoutes from './src/routes/adminRoutes.js';
import { errorHandler } from './src/middleware/errorHandler.js';
import { connectDB } from './src/config/db.js';
import { runSeed } from './src/config/seed.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares globales
app.use(cors());
app.use(express.json());

// Endpoint de salud / diagnóstico
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        service: 'HomeStyle Backend API (MongoDB Atlas)',
        timestamp: new Date().toISOString()
    });
});

// Registrar Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/collections', collectionsRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/admin', adminRoutes);

// Manejador centralizado de errores
app.use(errorHandler);

// Inicializar base de datos y servidor
async function startServer() {
    const isConnected = await connectDB();
    if (isConnected) {
        await runSeed();
    } else {
        console.warn('⚠️  Ejecutando en modo desconectado hasta que se configure la contraseña de MongoDB en backend/.env');
    }

    app.listen(PORT, () => {
        console.log(`🚀 Servidor HomeStyle Backend corriendo en http://localhost:${PORT}`);
        console.log(`📡 Endpoints API disponibles en http://localhost:${PORT}/api`);
    });
}

startServer().catch(err => {
    console.error('❌ Error al inicializar el servidor:', err);
});
