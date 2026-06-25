import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import AdminDashboard from '../components/AdminDashboard';
import AdminUsers from '../components/AdminUsers';
import AdminPets from '../components/AdminPets';
import AdminApplications from '../components/AdminApplications';

export default function Admin() {
  return (
    <div className="min-h-screen bg-light">
      <Sidebar isAdmin={true} />
      <div className="lg:ml-64 pt-20 lg:pt-0">
        <div className="p-6 lg:p-8 max-w-6xl mx-auto">
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/users" element={<AdminUsers />} />
            <Route path="/pets" element={<AdminPets />} />
            <Route path="/applications" element={<AdminApplications />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
