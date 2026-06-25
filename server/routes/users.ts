import express from 'express';
import { supabase } from '../lib/supabase.js';
import { authenticate, AuthRequest, authorizeAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, authorizeAdmin, async (_req: AuthRequest, res: express.Response) => {
  try {
    const { data: users, error } = await supabase
      .from('users')
      .select('id, name, email, role, avatar, created_at')
      .order('created_at', { ascending: false });
    if (error) return res.status(500).json({ error: error.message });
    res.json({ users: users || [] });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
});

router.get('/stats', authenticate, authorizeAdmin, async (_req: AuthRequest, res: express.Response) => {
  try {
    const { data: users } = await supabase.from('users').select('role');
    const { data: pets } = await supabase.from('pets').select('status');
    const { data: applications } = await supabase.from('applications').select('status');

    res.json({
      totalUsers: users?.length || 0,
      totalPets: pets?.length || 0,
      availablePets: pets?.filter(p => p.status === 'available').length || 0,
      adoptedPets: pets?.filter(p => p.status === 'adopted').length || 0,
      pendingRequests: applications?.filter(a => a.status === 'pending').length || 0,
      totalApplications: applications?.length || 0,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
});

export default router;
