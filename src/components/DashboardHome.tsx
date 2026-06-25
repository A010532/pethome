import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, FileText, Clock, PawPrint, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

interface Stats {
  favorites: number;
  applications: number;
  pending: number;
}

export default function DashboardHome() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats>({ favorites: 0, applications: 0, pending: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [, appRes] = await Promise.all([
          api.get('/applications/my'),
          api.get('/applications/my'),
        ]);
        const apps = appRes.data.applications || [];
        setStats({
          favorites: 0,
          applications: apps.length,
          pending: apps.filter((a: any) => a.status === 'pending').length,
        });
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const cards = [
    { title: 'My Applications', value: stats.applications, icon: FileText, link: '/dashboard/applications', color: 'bg-blue-50 text-blue-600' },
    { title: 'Pending Reviews', value: stats.pending, icon: Clock, link: '/dashboard/applications', color: 'bg-amber-50 text-amber-600' },
    { title: 'Favorites', value: stats.favorites, icon: Heart, link: '/dashboard/favorites', color: 'bg-red-50 text-red-600' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-dark font-display">Welcome back, {user?.name?.split(' ')[0]}!</h1>
        <p className="text-dark-300 mt-1">Here&apos;s what&apos;s happening with your adoption journey</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              to={card.link}
              className="block bg-white rounded-2xl p-6 border border-primary-50 hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${card.color} flex items-center justify-center`}>
                  <card.icon className="w-6 h-6" />
                </div>
                <ArrowRight className="w-4 h-4 text-dark-200" />
              </div>
              <div className="text-2xl font-bold text-dark font-display mb-1">
                {loading ? '-' : card.value}
              </div>
              <div className="text-sm text-dark-300">{card.title}</div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-primary-50 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <PawPrint className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-dark">Quick Actions</h3>
            <p className="text-sm text-dark-300">Continue your adoption journey</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/adopt"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-accent transition-colors"
          >
            <PawPrint className="w-4 h-4" /> Browse Pets
          </Link>
          <Link
            to="/dashboard/applications"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-50 text-primary text-sm font-medium hover:bg-primary-100 transition-colors"
          >
            <FileText className="w-4 h-4" /> View Applications
          </Link>
          <Link
            to="/dashboard/favorites"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-50 text-primary text-sm font-medium hover:bg-primary-100 transition-colors"
          >
            <Heart className="w-4 h-4" /> My Favorites
          </Link>
        </div>
      </div>
    </div>
  );
}
