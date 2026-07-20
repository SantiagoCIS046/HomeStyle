import { Router } from 'express';
import { getPublicCollections } from '../controllers/collectionsController.js';

const router = Router();

router.get('/', getPublicCollections);

export default router;
