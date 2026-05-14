import { Router } from 'express';
import { ProjectController } from '../controllers/project.controller';

const router = Router();

router.get('/', ProjectController.getAll);
router.post('/', ProjectController.create);

export default router;
