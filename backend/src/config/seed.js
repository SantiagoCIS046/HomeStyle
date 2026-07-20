import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Collection from '../models/Collection.js';
import { connectDB } from './db.js';

export async function runSeed() {
    console.log('🌱 Verificando inicialización de datos (Seed en MongoDB Atlas)...');

    const usersCount = await User.countDocuments();
    if (usersCount === 0) {
        const adminPassword = await bcrypt.hash('admin123', 10);
        const userPassword = await bcrypt.hash('user123', 10);

        await User.create([
            {
                fullName: 'Administrador HomeStyle',
                email: 'admin@homestyle.com',
                password: adminPassword,
                role: 'ADMIN'
            },
            {
                fullName: 'Cliente Ejemplo',
                email: 'user@homestyle.com',
                password: userPassword,
                role: 'USER'
            }
        ]);
        console.log('✅ Usuarios semilla creados en MongoDB Atlas (admin@homestyle.com y user@homestyle.com)');
    }

    const collectionsCount = await Collection.countDocuments();
    if (collectionsCount === 0) {
        const pastDate = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);

        await Collection.create([
            {
                id: 1,
                ref: 'REF_OC001',
                tag: 'URBAN_CHAOS',
                name: 'URBAN CHAOS',
                desc: 'Cortes asimétricos y texturas de asfalto.',
                imageUrl: '/assets/images/sudadera_brutalista.png',
                price: 128000,
                publishedAt: pastDate,
                specs: { material: 'Algodón Pesado', gsm: 400, fit: 'Oversized' }
            },
            {
                id: 2,
                ref: 'REF_IC401',
                tag: 'INDUSTRIAL_CORE',
                name: 'INDUSTRIAL CORE',
                desc: 'Inspirado en maquinaria pesada y zonas de carga.',
                imageUrl: '/assets/images/chamarra_negra.png',
                price: 185000,
                publishedAt: pastDate,
                specs: { material: 'Lona Impermeable', gsm: 450, fit: 'Boxy' }
            },
            {
                id: 3,
                ref: 'REF_TS_M1',
                tag: 'TECH_SHELL',
                name: 'TECH SHELL',
                desc: 'Máximo rendimiento en condiciones hostiles.',
                imageUrl: '/assets/images/camiseta_gris.png',
                price: 210000,
                publishedAt: pastDate,
                specs: { material: 'Nylon Ripstop', gsm: 320, fit: 'Technical' }
            },
            {
                id: 4,
                ref: 'REF_MV_21',
                tag: 'MINIMAL_VOID',
                name: 'MINIMAL VOID',
                desc: 'Sin branding, sin ruido. Solo forma y tela.',
                imageUrl: '/assets/images/pantalon_cargo.png',
                price: 95000,
                publishedAt: pastDate,
                specs: { material: 'Algodón Peinado', gsm: 350, fit: 'Relaxed' }
            }
        ]);
        console.log('✅ Colecciones iniciales creadas en MongoDB Atlas.');
    }
}

if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
    connectDB().then(() => runSeed()).catch(console.error);
}
