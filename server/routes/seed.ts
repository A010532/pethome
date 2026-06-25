import express from 'express';
import { supabase } from '../lib/supabase.js';

const router = express.Router();

const pets = [
  {
    name: 'Luna', species: 'dog', breed: 'Golden Retriever', age: 2, gender: 'female',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&auto=format&fit=crop',
    description: 'Luna is a playful and loving Golden Retriever who adores children and loves playing fetch. She is fully trained and ready for her forever home.',
    health_status: 'healthy', vaccination_status: 'up_to_date', personality: 'Playful, Gentle, Loyal', status: 'available'
  },
  {
    name: 'Max', species: 'dog', breed: 'German Shepherd', age: 3, gender: 'male',
    image: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=600&auto=format&fit=crop',
    description: 'Max is a loyal German Shepherd with a protective nature. He is excellent with families and enjoys outdoor activities.',
    health_status: 'healthy', vaccination_status: 'up_to_date', personality: 'Loyal, Protective, Active', status: 'available'
  },
  {
    name: 'Bella', species: 'cat', breed: 'Siamese', age: 1, gender: 'female',
    image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?w=600&auto=format&fit=crop',
    description: 'Bella is an elegant Siamese cat with a gentle demeanor. She loves to be held and will purr her way into your heart.',
    health_status: 'healthy', vaccination_status: 'up_to_date', personality: 'Gentle, Affectionate, Calm', status: 'available'
  },
  {
    name: 'Charlie', species: 'dog', breed: 'Beagle', age: 4, gender: 'male',
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=600&auto=format&fit=crop',
    description: 'Charlie is a curious Beagle with a nose for adventure. He loves exploring and is great with other pets.',
    health_status: 'healthy', vaccination_status: 'up_to_date', personality: 'Curious, Friendly, Adventurous', status: 'available'
  },
  {
    name: 'Whiskers', species: 'cat', breed: 'Tabby', age: 2, gender: 'male',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600&auto=format&fit=crop',
    description: 'Whiskers is an independent cat who enjoys both playtime and quiet naps. He is a perfect companion for any household.',
    health_status: 'healthy', vaccination_status: 'up_to_date', personality: 'Independent, Playful, Curious', status: 'available'
  },
  {
    name: 'Rocky', species: 'dog', breed: 'Labrador', age: 5, gender: 'male',
    image: 'https://images.unsplash.com/photo-1591769225440-811ad7d6eca6?w=600&auto=format&fit=crop',
    description: 'Rocky is a mature Labrador who is calm, well-behaved, and loves long walks. He is the perfect companion for a peaceful home.',
    health_status: 'healthy', vaccination_status: 'up_to_date', personality: 'Calm, Gentle, Patient', status: 'available'
  },
  {
    name: 'Mittens', species: 'cat', breed: 'Persian', age: 3, gender: 'female',
    image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=600&auto=format&fit=crop',
    description: 'Mittens is a fluffy Persian cat with a luxurious coat. She loves being groomed and lounging in sunny spots.',
    health_status: 'healthy', vaccination_status: 'up_to_date', personality: 'Relaxed, Elegant, Sweet', status: 'available'
  },
  {
    name: 'Daisy', species: 'dog', breed: 'Corgi', age: 1, gender: 'female',
    image: 'https://images.unsplash.com/photo-1612536053062-2a2b6c7c9f2c?w=600&auto=format&fit=crop',
    description: 'Daisy is a cheerful Corgi with a big personality. She loves belly rubs and is always ready for playtime.',
    health_status: 'healthy', vaccination_status: 'up_to_date', personality: 'Cheerful, Playful, Friendly', status: 'available'
  },
];

router.post('/', async (_req: express.Request, res: express.Response) => {
  try {
    const { data: existing } = await supabase.from('pets').select('id').limit(1);
    if (existing && existing.length > 0) {
      return res.json({ message: 'Pets already seeded' });
    }

    const { data, error } = await supabase.from('pets').insert(pets).select();
    if (error) return res.status(500).json({ error: error.message });
    res.json({ message: 'Seed complete', count: data?.length });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
});

export default router;
