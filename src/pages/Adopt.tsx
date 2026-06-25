import { useEffect, useState, useMemo } from 'react';
import { Search, Dog, Cat, ArrowUpDown } from 'lucide-react';
import { api } from '../lib/api.js';
import PetCard from '../components/PetCard.js';
import { useAuth } from '../context/AuthContext.js';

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
  created_at: string;
}

export default function Adopt() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [species, setSpecies] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('newest');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    api.get('/pets')
      .then(({ data }) => setPets(data.pets || []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      api.get('/applications/my')
        .then(({ data }) => {
          if (data.applications) {
            const favs = data.applications.map((a: any) => a.pet_id);
            setFavorites(new Set(favs));
          }
        })
        .catch(() => {});
    }
  }, [isAuthenticated]);

  const filteredPets = useMemo(() => {
    let result = [...pets];
    if (search) result = result.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.breed.toLowerCase().includes(search.toLowerCase()));
    if (species) result = result.filter((p) => p.species === species);
    if (sortBy === 'newest') result.sort((a, b) => new Date(b.created_at || '').getTime() - new Date(a.created_at || '').getTime());
    if (sortBy === 'age-asc') result.sort((a, b) => a.age - b.age);
    if (sortBy === 'age-desc') result.sort((a, b) => b.age - a.age);
    if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [pets, search, species, sortBy]);

  const handleToggleFavorite = (petId: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(petId)) next.delete(petId);
      else next.add(petId);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-light pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-dark font-display mb-2">Find Your Companion</h1>
          <p className="text-dark-300">Browse all our pets available for adoption</p>
        </div>

        <div className="bg-white rounded-2xl border border-primary-50 p-4 mb-8 flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-300" />
            <input
              type="text"
              placeholder="Search by name or breed..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-primary-100 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setSpecies(species === 'dog' ? '' : 'dog')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                species === 'dog' ? 'bg-primary text-white' : 'bg-primary-50 text-dark-300 hover:bg-primary-100'
              }`}
            >
              <Dog className="w-4 h-4" /> Dogs
            </button>
            <button
              onClick={() => setSpecies(species === 'cat' ? '' : 'cat')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                species === 'cat' ? 'bg-primary text-white' : 'bg-primary-50 text-dark-300 hover:bg-primary-100'
              }`}
            >
              <Cat className="w-4 h-4" /> Cats
            </button>
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-3 pr-10 py-2.5 rounded-xl border border-primary-100 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none bg-white"
            >
              <option value="newest">Newest First</option>
              <option value="age-asc">Age: Youngest</option>
              <option value="age-desc">Age: Oldest</option>
              <option value="name">Name A-Z</option>
            </select>
            <ArrowUpDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-300 pointer-events-none" />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-96 animate-pulse" />
            ))}
          </div>
        ) : filteredPets.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-dark font-display mb-2">No pets found</h3>
            <p className="text-dark-300">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPets.map((pet, i) => (
              <PetCard
                key={pet.id}
                pet={pet}
                index={i}
                isFavorite={favorites.has(pet.id)}
                onToggleFavorite={handleToggleFavorite}
                showFavorite={isAuthenticated}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
