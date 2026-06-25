import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Dog, PawPrint, ClipboardList, TrendingUp } from 'lucide-react';
import { api } from '../lib/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface Stats {
  totalUsers: number;
  totalPets: number;
  availablePets: number;
  adoptedPets: number;
  pendingRequests: number;
  totalApplications: number;
}

const COLORS = ['#FFB84C', '#FF8A00', '#4F46E5', '#10B981', '#F59E0B'];

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/users/stats')
      .then(({ data }) => setStats(data))
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { title: 'Total Users', value: stats?.totalUsers ?? 0, icon: Users, color: 'bg-blue-50 text-blue-600' },
    { title: 'Total Pets', value: stats?.totalPets ?? 0, icon: Dog, color: 'bg-emerald-50 text-emerald-600' },
    { title: 'Available Pets', value: stats?.availablePets ?? 0, icon: PawPrint, color: 'bg-primary-50 text-primary' },
    { title: 'Adopted Pets', value: stats?.adoptedPets ?? 0, icon: TrendingUp, color: 'bg-purple-50 text-purple-600' },
    { title: 'Pending Requests', value: stats?.pendingRequests ?? 0, icon: ClipboardList, color: 'bg-amber-50 text-amber-600' },
  ];

  const petData = [
    { name: 'Available', value: stats?.availablePets ?? 0 },
    { name: 'Adopted', value: stats?.adoptedPets ?? 0 },
  ];

  const appData = [
    { name: 'Pending', value: stats?.pendingRequests ?? 0 },
    { name: 'Resolved', value: (stats?.totalApplications ?? 0) - (stats?.pendingRequests ?? 0) },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-dark font-display">Admin Dashboard</h1>
        <p className="text-dark-300 mt-1">Overview of your platform</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl p-5 border border-primary-50 hover:shadow-lg transition-all"
          >
            <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center mb-3`}>
              <card.icon className="w-5 h-5" />
            </div>
            <div className="text-2xl font-bold text-dark font-display mb-1">
              {loading ? '-' : card.value.toLocaleString()}
            </div>
            <div className="text-xs text-dark-300">{card.title}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-primary-50 p-6">
          <h3 className="font-semibold text-dark mb-4">Pet Status</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={petData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                  {petData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-primary-50 p-6">
          <h3 className="font-semibold text-dark mb-4">Applications</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={appData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#FFB84C" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
