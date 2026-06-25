import express from 'express';
import { body, param, validationResult } from 'express-validator';
import { supabase } from '../lib/supabase.js';
import { authenticate, AuthRequest, authorizeAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req: express.Request, res: express.Response) => {
  try {
    let query = supabase.from('pets').select('*');
    if (req.query.species) query = query.eq('species', req.query.species);
    if (req.query.status) query = query.eq('status', req.query.status);
    if (req.query.search) query = query.ilike('name', `%${req.query.search}%`);
    const { data: pets, error } = await query.order('created_at', { ascending: false });
    if (error) return res.status(500).json({ error: error.message });
    res.json({ pets: pets || [] });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
});

router.get('/:id', [param('id').isUUID()], async (req: express.Request, res: express.Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { data: pet, error } = await supabase.from('pets').select('*').eq('id', req.params.id).single();
    if (error) return res.status(404).json({ error: 'Pet not found' });
    res.json({ pet });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
});

router.post('/', authenticate, authorizeAdmin, [
  body('name').trim().notEmpty(),
  body('species').trim().notEmpty(),
  body('breed').trim().notEmpty(),
  body('age').isInt({ min: 0 }),
  body('gender').isIn(['male', 'female']),
  body('image').trim().notEmpty(),
  body('description').trim().notEmpty(),
  body('healthStatus').trim().notEmpty(),
  body('vaccinationStatus').trim().notEmpty(),
  body('personality').trim().notEmpty(),
], async (req: AuthRequest, res: express.Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, species, breed, age, gender, image, description, healthStatus, vaccinationStatus, personality } = req.body;
  try {
    const { data: pet, error } = await supabase
      .from('pets')
      .insert({ name, species, breed, age, gender, image, description, health_status: healthStatus, vaccination_status: vaccinationStatus, personality })
      .select()
      .single();
    if (error) return res.status(500).json({ error: error.message });
    res.status(201).json({ pet });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
});

router.put('/:id', authenticate, authorizeAdmin, [
  param('id').isUUID(),
  body('name').optional().trim().notEmpty(),
  body('species').optional().trim().notEmpty(),
  body('breed').optional().trim().notEmpty(),
  body('age').optional().isInt({ min: 0 }),
  body('gender').optional().isIn(['male', 'female']),
  body('status').optional().isIn(['available', 'adopted', 'pending']),
], async (req: AuthRequest, res: express.Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { data: pet, error } = await supabase.from('pets').update(req.body).eq('id', req.params.id).select().single();
    if (error) return res.status(500).json({ error: error.message });
    res.json({ pet });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
});

router.delete('/:id', authenticate, authorizeAdmin, [param('id').isUUID()], async (req: AuthRequest, res: express.Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { error } = await supabase.from('pets').delete().eq('id', req.params.id);
    if (error) return res.status(500).json({ error: error.message });
    res.json({ message: 'Pet deleted' });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
});

export default router;
