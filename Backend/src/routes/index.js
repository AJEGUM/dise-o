import { Router } from 'express';
import { pool } from '../config/db.js';
import authRoutes from './auth.routes.js';

const router = Router();

// Estado de la API y de la base de datos
router.get('/salud', async (_req, res) => {
  let db = true;
  try {
    await pool.query('SELECT 1');
  } catch {
    db = false;
  }
  res.status(db ? 200 : 503).json({ ok: db, db });
});

router.use('/auth', authRoutes);

export default router;
