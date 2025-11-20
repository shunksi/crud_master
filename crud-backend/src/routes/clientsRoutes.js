import { Router } from 'express';
import { getClients, createClients } from '../controllers/clientController.js';
const router = Router();
router.get('/', getClients);
router.post('/', createClients);
export default router;
//# sourceMappingURL=clientsRoutes.js.map