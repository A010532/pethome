import express from 'express';
import { body, param, validationResult } from 'express-validator';
import { supabase } from '../lib/supabase.js';
import { authenticate, AuthRequest, authorizeAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, [
  body('petId').isUUID(),
  body('message').trim().notEmpty().withMessage('Message is required'),
], async (req: AuthRequest, res: express.Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { petId, message } = req.body;
  const userId = req.user!.id;

  try {
    const { data: pet } = await supabase.from('pets').select('status').eq('id', petId).single();
    if (!pet || pet.status !== 'available') return res.status(400).json({ error: 'Pet is not available for adoption' });

    const { data: existing } = await supabase.from('applications').select('id').eq('user_id', userId).eq('pet_id', petId).single();
    if (existing) return res.status(400).json({ error: 'You already applied for this pet' });

    const { data: application, error } = await supabase
      .from('applications')
      .insert({ user_id: userId, pet_id: petId, message })
      .select('*, pets(*)')
      .single();
    if (error) return res.status(500).json({ error: error.message });
    res.status(201).json({ application });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
});

router.get('/my', authenticate, async (req: AuthRequest, res: express.Response) => {
  try {
    const { data: applications, error } = await supabase
      .from('applications')
      .select('*, pets(*)')
      .eq('user_id', req.user!.id)
      .order('created_at', { ascending: false });
    if (error) return res.status(500).json({ error: error.message });
    res.json({ applications: applications || [] });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
});

router.get('/', authenticate, authorizeAdmin, async (_req: AuthRequest, res: express.Response) => {
  try {
    const { data: applications, error } = await supabase
      .from('applications')
      .select('*, pets(*), users!applications_user_id_fkey(id, name, email)')
      .order('created_at', { ascending: false });
    if (error) return res.status(500).json({ error: error.message });
    res.json({ applications: applications || [] });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
});

router.put('/:id', authenticate, authorizeAdmin, [
  param('id').isUUID(),
  body('status').isIn(['pending', 'approved', 'rejected']),
], async (req: AuthRequest, res: express.Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { data: application, error } = await supabase
      .from('applications')
      .update({ status: req.body.status })
      .eq('id', req.params.id)
      .select('*, pets(*), users!applications_user_id_fkey(id, name, email)')
      .single();
    if (error) return res.status(500).json({ error: error.message });

    if (req.body.status === 'approved') {
      await supabase.from('pets').update({ status: 'adopted' }).eq('id', application.pet_id);
    }

    res.json({ application });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
});

export default router;
