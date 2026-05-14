import { Router } from 'express';
import { TaskController } from '../controllers/task.controller';

const router = Router();

router.get('/status/:status', TaskController.getByStatus);
router.post('/', TaskController.create);
router.patch('/:id', TaskController.updateStatus);

export default router;
