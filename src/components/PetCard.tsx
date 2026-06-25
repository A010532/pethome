import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, Calendar, Tag } from 'lucide-react';

interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: number;
  gender: string;
  image: string;
  status: string;
  description?: string;
}

interface PetCardProps {
  pet: Pet;
  index?: number;
  isFavorite?: boolean;
  onToggleFavorite?: (petId: string) => void;
  showFavorite?: boolean;
}

export default function PetCard({ pet, index = 0, isFavorite, onToggleFavorite, showFavorite = true }: PetCardProps) {
  const [imgError, setImgError] = useState(false);
  const [liked, setLiked] = useState(isFavorite || false);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLiked(!liked);
    onToggleFavorite?.(pet.id);
  };

  const statusColor =
    pet.status === 'available' ? 'bg-emerald-500' :
    pet.status === 'adopted' ? 'bg-blue-500' :
    'bg-amber-500';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group bg-white rounded-2xl shadow-sm border border-primary-50 overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
    >
      <Link to={`/adopt/${pet.id}`} className="block">
        <div className="relative overflow-hidden aspect-[4/3]">
          <img
            src={imgError ? 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&auto=format&fit=crop' : pet.image}
            alt={pet.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-white text-xs font-medium capitalize ${statusColor}`}>
            {pet.status}
          </div>
          {showFavorite && (
            <button
              onClick={handleFavorite}
              className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
                liked ? 'bg-red-500 text-white' : 'bg-white/90 text-dark-300 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-lg font-semibold text-dark font-display">{pet.name}</h3>
              <p className="text-sm text-dark-300">{pet.breed}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-dark-300 mb-3">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {pet.age} {pet.age === 1 ? 'year' : 'years'}
            </span>
            <span className="flex items-center gap-1 capitalize">
              <Tag className="w-3.5 h-3.5" />
              {pet.gender}
            </span>
          </div>

          <p className="text-sm text-dark-300 line-clamp-2 mb-4">{pet.description || 'No description available.'}</p>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary-50 text-primary text-xs font-medium">
              <Eye className="w-3.5 h-3.5" />
              View Details
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
