import express from 'express';
import { call1, call2 } from '../controllers/lesson_1.js';

const router = express.Router();

router.get('/', call1);
router.get('/call2', call2);

export default router;