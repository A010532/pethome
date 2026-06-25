import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Calendar, Tag, ArrowLeft, Stethoscope, Syringe, Sparkles, Send, CheckCircle } from 'lucide-react';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: number;
  gender: string;
  image: string;
  description: string;
  health_status: string;
  vaccination_status: string;
  personality: string;
  status: string;
}

export default function PetDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState('');
  const [showApply, setShowApply] = useState(false);
  const [applied, setApplied] = useState(false);
  const [error, setError] = useState('');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!id) return;
    api.get(`/pets/${id}`)
      .then(({ data }) => setPet(data.pet))
      .catch(() => setError('Pet not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setApplying(true);
    setError('');
    try {
      await api.post('/applications', { petId: id, message });
      setApplied(true);
      setShowApply(false);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to submit application');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-light flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!pet) {
    return (
      <div className="min-h-screen bg-light flex items-center justify-center">
        <div className="text-center">
          <p className="text-dark-300 mb-4">Pet not found</p>
          <button onClick={() => navigate('/adopt')} className="text-primary font-medium hover:text-accent">
            Back to pets
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate('/adopt')} className="flex items-center gap-2 text-dark-300 hover:text-primary transition-colors mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to pets
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="relative">
            <img
              src={imgError ? 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop' : pet.image}
              alt={pet.name}
              onError={() => setImgError(true)}
              className="w-full h-96 lg:h-[500px] object-cover rounded-3xl shadow-lg"
            />
            <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-white text-sm font-medium capitalize ${
              pet.status === 'available' ? 'bg-emerald-500' : pet.status === 'adopted' ? 'bg-blue-500' : 'bg-amber-500'
            }`}>
              {pet.status}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col">
            <h1 className="text-3xl lg:text-4xl font-bold text-dark font-display mb-2">{pet.name}</h1>
            <p className="text-lg text-primary font-medium mb-6">{pet.breed}</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white rounded-xl p-4 border border-primary-50">
                <div className="flex items-center gap-2 text-sm text-dark-300 mb-1">
                  <Calendar className="w-4 h-4" /> Age
                </div>
                <div className="font-semibold text-dark">{pet.age} {pet.age === 1 ? 'year' : 'years'}</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-primary-50">
                <div className="flex items-center gap-2 text-sm text-dark-300 mb-1">
                  <Tag className="w-4 h-4" /> Gender
                </div>
                <div className="font-semibold text-dark capitalize">{pet.gender}</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-primary-50">
                <div className="flex items-center gap-2 text-sm text-dark-300 mb-1">
                  <Stethoscope className="w-4 h-4" /> Health
                </div>
                <div className="font-semibold text-dark capitalize">{pet.health_status}</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-primary-50">
                <div className="flex items-center gap-2 text-sm text-dark-300 mb-1">
                  <Syringe className="w-4 h-4" /> Vaccination
                </div>
                <div className="font-semibold text-dark capitalize">{pet.vaccination_status}</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-primary-50 mb-6">
              <div className="flex items-center gap-2 text-sm text-dark-300 mb-2">
                <Sparkles className="w-4 h-4" /> Personality
              </div>
              <div className="text-dark">{pet.personality}</div>
            </div>

            <p className="text-dark-300 leading-relaxed mb-6">{pet.description}</p>

            {applied && (
              <div className="mb-4 p-4 rounded-xl bg-emerald-50 text-emerald-600 flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4" /> Application submitted successfully!
              </div>
            )}

            {pet.status === 'available' && (
              <div>
                {!showApply ? (
                  <button
                    onClick={() => {
                      if (!isAuthenticated) { navigate('/login'); return; }
                      setShowApply(true);
                    }}
                    className="w-full py-4 rounded-xl bg-primary text-white font-medium hover:bg-accent transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
                  >
                    <Heart className="w-5 h-5" /> Adopt {pet.name}
                  </button>
                ) : (
                  <form onSubmit={handleApply} className="bg-white rounded-xl border border-primary-50 p-4">
                    {error && <div className="mb-3 p-3 rounded-xl bg-red-50 text-red-500 text-sm">{error}</div>}
                    <label className="block text-sm font-medium text-dark mb-2">Why would you like to adopt {pet.name}?</label>
                    <textarea
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-primary-100 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none h-24 mb-3"
                      placeholder="Tell us about your home and why you'd be a great match..."
                    />
                    <div className="flex gap-3">
                      <button type="submit" disabled={applying} className="flex-1 py-3 rounded-xl bg-primary text-white font-medium hover:bg-accent transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                        {applying ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Send className="w-4 h-4" />}
                        Submit Application
                      </button>
                      <button type="button" onClick={() => setShowApply(false)} className="px-4 py-3 rounded-xl border border-primary-100 text-dark-300 text-sm hover:bg-primary-50 transition-colors">
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
