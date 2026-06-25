import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Search } from 'lucide-react';
import { api } from '../lib/api';
import PetCard from './PetCard';

interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: number;
  gender: string;
  image: string;
  description: string;
  status: string;
}

export default function UserFavorites() {
  const [favorites, setFavorites] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        // Get applications to find favorite pets
        const { data } = await api.get('/applications/my');
        const petIds = (data.applications || []).map((a: any) => a.pet_id);
        if (petIds.length > 0) {
          const petsRes = await api.get('/pets');
          const allPets = petsRes.data.pets || [];
          setFavorites(allPets.filter((p: Pet) => petIds.includes(p.id)));
        }
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="text-2xl font-bold text-dark font-display mb-2">Favorites</h1>
      <p className="text-dark-300 mb-6">Pets you&apos;ve shown interest in</p>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl h-80 animate-pulse" />
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-primary-50">
          <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-dark font-display mb-2">No favorites yet</h3>
          <p className="text-dark-300 mb-4">Browse pets and start your adoption journey</p>
          <a href="/adopt" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-accent transition-colors">
            <Search className="w-4 h-4" /> Browse Pets
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((pet, i) => (
            <PetCard key={pet.id} pet={pet} index={i} showFavorite={false} />
          ))}
        </div>
      )}
    </motion.div>
  );
}
