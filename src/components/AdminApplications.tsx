import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, CheckCircle, XCircle, Clock } from 'lucide-react';
import { api } from '../lib/api';

interface Application {
  id: string;
  user_id: string;
  pet_id: string;
  message: string;
  status: string;
  created_at: string;
  pets: {
    name: string;
    image: string;
    breed: string;
  };
  users: {
    id: string;
    name: string;
    email: string;
  };
}

export default function AdminApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    api.get('/applications').then(({ data }) => setApplications(data.applications || [])).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleStatus = async (id: string, status: string) => {
    try {
      await api.put(`/applications/${id}`, { status });
      load();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update');
    }
  };

  const statusConfig: Record<string, { icon: any; color: string; bg: string }> = {
    pending: { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    approved: { icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    rejected: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-dark font-display">Applications</h1>
        <p className="text-dark-300 mt-1">Review adoption requests</p>
      </div>

      <div className="bg-white rounded-2xl border border-primary-50 overflow-hidden">
        <div className="p-6 border-b border-primary-50 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
            <ClipboardList className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <div className="font-semibold text-dark">All Applications</div>
            <div className="text-sm text-dark-300">{applications.length} requests</div>
          </div>
        </div>

        {loading ? (
          <div className="p-6 space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-20 bg-dark-50 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : applications.length === 0 ? (
          <div className="p-6 text-center text-dark-300">No applications yet</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary-50">
                <tr>
                  <th className="text-left text-xs font-semibold text-dark-300 uppercase px-6 py-3">Applicant</th>
                  <th className="text-left text-xs font-semibold text-dark-300 uppercase px-6 py-3">Pet</th>
                  <th className="text-left text-xs font-semibold text-dark-300 uppercase px-6 py-3">Message</th>
                  <th className="text-left text-xs font-semibold text-dark-300 uppercase px-6 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-dark-300 uppercase px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary-50">
                {applications.map((app, i) => {
                  const config = statusConfig[app.status] || { icon: Clock, color: 'text-dark-300', bg: 'bg-dark-50' };
                  const StatusIcon = config.icon;
                  return (
                    <motion.tr
                      key={app.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="hover:bg-primary-50/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="font-medium text-dark text-sm">{app.users?.name}</div>
                        <div className="text-xs text-dark-300">{app.users?.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={app.pets?.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                          <div>
                            <div className="font-medium text-dark text-sm">{app.pets?.name}</div>
                            <div className="text-xs text-dark-300">{app.pets?.breed}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-dark-300 max-w-xs truncate">{app.message}</td>
                      <td className="px-6 py-4">
                        <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${config.bg} ${config.color}`}>
                          <StatusIcon className="w-3.5 h-3.5" />
                          <span className="capitalize">{app.status}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          {app.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleStatus(app.id, 'approved')}
                                className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors"
                                title="Approve"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleStatus(app.id, 'rejected')}
                                className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                                title="Reject"
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
