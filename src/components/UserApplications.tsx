import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { api } from '../lib/api';

interface Application {
  id: string;
  pet_id: string;
  message: string;
  status: string;
  created_at: string;
  pets: {
    name: string;
    image: string;
    breed: string;
  };
}

export default function UserApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/applications/my')
      .then(({ data }) => setApplications(data.applications || []))
      .finally(() => setLoading(false));
  }, []);

  const statusConfig: Record<string, { icon: any; color: string; bg: string }> = {
    pending: { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    approved: { icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    rejected: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="text-2xl font-bold text-dark font-display mb-2">My Applications</h1>
      <p className="text-dark-300 mb-6">Track your adoption requests</p>

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl h-24 animate-pulse" />
          ))}
        </div>
      ) : applications.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-primary-50">
          <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-dark font-display mb-2">No applications yet</h3>
          <p className="text-dark-300">Apply to adopt a pet and track your requests here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app, i) => {
            const config = statusConfig[app.status] || { icon: AlertCircle, color: 'text-dark-300', bg: 'bg-dark-50' };
            const StatusIcon = config.icon;
            return (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl border border-primary-50 p-5 flex items-center gap-4 hover:shadow-md transition-all"
              >
                <img
                  src={app.pets?.image || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=200&auto=format&fit=crop'}
                  alt={app.pets?.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-dark">{app.pets?.name || 'Unknown Pet'}</div>
                  <div className="text-sm text-dark-300">{app.pets?.breed || ''}</div>
                  <div className="text-xs text-dark-200 mt-1">{app.message?.slice(0, 60)}...</div>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${config.bg} ${config.color} text-sm font-medium`}>
                  <StatusIcon className="w-4 h-4" />
                  <span className="capitalize">{app.status}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
