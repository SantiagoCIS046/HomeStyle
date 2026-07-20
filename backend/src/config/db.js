import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export async function connectDB() {
    const uri = process.env.MONGODB_URI;

    if (!uri || uri.includes('<db_password>')) {
        console.warn('⚠️  MONGODB_URI contiene la plantilla <db_password>. Por favor reemplaza <db_password> con la contraseña real en backend/.env');
        return false;
    }

    try {
        const conn = await mongoose.connect(uri);
        console.log(`🍃 Conectado a MongoDB Atlas: ${conn.connection.host} / ${conn.connection.name}`);
        return true;
    } catch (error) {
        console.error('❌ Error de conexión a MongoDB Atlas:', error.message);
        return false;
    }
}
