import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dog, Plus, Trash2, Edit2, X, Check } from 'lucide-react';
import { api } from '../lib/api';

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

const emptyPet = {
  name: '', species: 'dog', breed: '', age: 1, gender: 'male',
  image: '', description: '', health_status: 'healthy', vaccination_status: 'up_to_date', personality: '', status: 'available',
};

export default function AdminPets() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Pet | null>(null);
  const [form, setForm] = useState(emptyPet);
  const [submitting, setSubmitting] = useState(false);

  const loadPets = () => {
    api.get('/pets').then(({ data }) => setPets(data.pets || [])).finally(() => setLoading(false));
  };

  useEffect(() => { loadPets(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editing) {
        await api.put(`/pets/${editing.id}`, form);
      } else {
        await api.post('/pets', form);
      }
      setShowForm(false);
      setEditing(null);
      setForm(emptyPet);
      loadPets();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to save pet');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this pet?')) return;
    try {
      await api.delete(`/pets/${id}`);
      loadPets();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to delete');
    }
  };

  const startEdit = (pet: Pet) => {
    setEditing(pet);
    setForm({
      name: pet.name, species: pet.species, breed: pet.breed, age: pet.age,
      gender: pet.gender, image: pet.image, description: pet.description,
      health_status: pet.health_status, vaccination_status: pet.vaccination_status,
      personality: pet.personality, status: pet.status,
    });
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-dark font-display">Pets</h1>
          <p className="text-dark-300 mt-1">Manage pets on the platform</p>
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setEditing(null); setForm(emptyPet); }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-accent transition-colors"
        >
          {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showForm ? 'Cancel' : 'Add Pet'}
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white rounded-2xl border border-primary-50 p-6 mb-6"
          >
            <h3 className="font-semibold text-dark mb-4">{editing ? 'Edit Pet' : 'Add New Pet'}</h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-dark mb-1">Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-primary-100 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-dark mb-1">Species</label>
                <select value={form.species} onChange={(e) => setForm({ ...form, species: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-primary-100 text-sm outline-none">
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-dark mb-1">Breed</label>
                <input required value={form.breed} onChange={(e) => setForm({ ...form, breed: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-primary-100 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-dark mb-1">Age</label>
                <input type="number" required min={0} value={form.age} onChange={(e) => setForm({ ...form, age: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 rounded-xl border border-primary-100 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-dark mb-1">Gender</label>
                <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-primary-100 text-sm outline-none">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-dark mb-1">Image URL</label>
                <input required value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-primary-100 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" placeholder="https://..." />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <label className="block text-xs font-medium text-dark mb-1">Description</label>
                <textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-primary-100 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none h-20" />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <button type="submit" disabled={submitting} className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-accent transition-colors disabled:opacity-50">
                  {submitting ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Check className="w-4 h-4" />}
                  {editing ? 'Update Pet' : 'Add Pet'}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-2xl border border-primary-50 overflow-hidden">
        <div className="p-6 border-b border-primary-50 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
            <Dog className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <div className="font-semibold text-dark">All Pets</div>
            <div className="text-sm text-dark-300">{pets.length} pets</div>
          </div>
        </div>

        {loading ? (
          <div className="p-6 space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-14 bg-dark-50 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary-50">
                <tr>
                  <th className="text-left text-xs font-semibold text-dark-300 uppercase px-6 py-3">Pet</th>
                  <th className="text-left text-xs font-semibold text-dark-300 uppercase px-6 py-3">Species</th>
                  <th className="text-left text-xs font-semibold text-dark-300 uppercase px-6 py-3">Breed</th>
                  <th className="text-left text-xs font-semibold text-dark-300 uppercase px-6 py-3">Age</th>
                  <th className="text-left text-xs font-semibold text-dark-300 uppercase px-6 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-dark-300 uppercase px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary-50">
                {pets.map((pet, i) => (
                  <motion.tr
                    key={pet.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="hover:bg-primary-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={pet.image} alt={pet.name} className="w-10 h-10 rounded-lg object-cover" />
                        <span className="font-medium text-dark text-sm">{pet.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-dark-300 capitalize">{pet.species}</td>
                    <td className="px-6 py-4 text-sm text-dark-300">{pet.breed}</td>
                    <td className="px-6 py-4 text-sm text-dark-300">{pet.age} years</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                        pet.status === 'available' ? 'bg-emerald-50 text-emerald-600' :
                        pet.status === 'adopted' ? 'bg-blue-50 text-blue-600' :
                        'bg-amber-50 text-amber-600'
                      }`}>
                        {pet.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => startEdit(pet)} className="p-2 rounded-lg text-dark-300 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(pet.id)} className="p-2 rounded-lg text-dark-300 hover:bg-red-50 hover:text-red-600 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
