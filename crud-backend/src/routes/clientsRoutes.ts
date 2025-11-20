import { Router } from 'express';

import { 
    getClients,
    getClient,
    createClients,
    updateClient,
    deleteClient, 
    search,
} from '../controllers/clientController.js'

const router = Router();


router.get('/', getClients);
router.get('/:id', getClient);
router.post('/', createClients);
router.put("/:id", updateClient);
router.delete("/:id", deleteClient);
router.get("/search/:query", search)
export default router;
