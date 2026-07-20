import Collection from '../models/Collection.js';

/**
 * Obtener productos públicos (solo los donde publishedAt <= ahora)
 */
export async function getPublicCollections(req, res) {
    try {
        const now = new Date();
        const published = await Collection.find({ publishedAt: { $lte: now } }).sort({ publishedAt: -1 });
        res.json(published);
    } catch (error) {
        console.error('Error al obtener colecciones públicas:', error);
        res.status(500).json({ error: 'Error al obtener productos.' });
    }
}

/**
 * Obtener todos los productos (Administrador)
 */
export async function getAllCollectionsAdmin(req, res) {
    try {
        const collections = await Collection.find().sort({ createdAt: -1 });
        res.json(collections);
    } catch (error) {
        console.error('Error al obtener productos de admin:', error);
        res.status(500).json({ error: 'Error al obtener catálogo completo.' });
    }
}

/**
 * Crear un nuevo producto (Administrador)
 */
export async function createCollection(req, res) {
    try {
        const { name, tag, desc, imageUrl, image, price, publishedAt, specs, ref } = req.body;

        if (!name || !price) {
            return res.status(400).json({ error: 'Nombre y precio son obligatorios.' });
        }

        const formattedName = String(name).toUpperCase();
        const defaultPublish = new Date(Date.now() + 24 * 60 * 60 * 1000);

        const newCollection = await Collection.create({
            id: Date.now(),
            ref: ref || `REF_${formattedName.replace(/\s+/g, '_').slice(0, 6)}`,
            tag: tag || 'URBAN_CHAOS',
            name: formattedName,
            desc: desc || '',
            imageUrl: imageUrl || image || '',
            image: image || imageUrl || '',
            price: Number(price),
            publishedAt: publishedAt ? new Date(publishedAt) : defaultPublish,
            specs: specs || {}
        });

        res.status(201).json(newCollection);
    } catch (error) {
        console.error('Error al crear colección:', error);
        res.status(500).json({ error: 'Error al crear producto.' });
    }
}

/**
 * Actualizar producto (Administrador)
 */
export async function updateCollection(req, res) {
    try {
        const { id } = req.params;
        const updates = req.body;

        if (updates.name) {
            updates.name = String(updates.name).toUpperCase();
        }

        const updatedCollection = await Collection.findOneAndUpdate(
            { $or: [{ _id: id }, { id: Number(id) }] },
            updates,
            { new: true }
        );

        if (!updatedCollection) {
            return res.status(404).json({ error: 'Producto no encontrado.' });
        }

        res.json(updatedCollection);
    } catch (error) {
        console.error('Error al actualizar colección:', error);
        res.status(500).json({ error: 'Error al actualizar producto.' });
    }
}

/**
 * Eliminar producto (Administrador)
 */
export async function deleteCollection(req, res) {
    try {
        const { id } = req.params;

        const deletedCollection = await Collection.findOneAndDelete({
            $or: [{ _id: id }, { id: Number(id) }]
        });

        if (!deletedCollection) {
            return res.status(404).json({ error: 'Producto no encontrado.' });
        }

        res.json({ message: 'Producto eliminado correctamente.' });
    } catch (error) {
        console.error('Error al eliminar colección:', error);
        res.status(500).json({ error: 'Error al eliminar producto.' });
    }
}
