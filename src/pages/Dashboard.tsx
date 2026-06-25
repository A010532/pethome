import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import DashboardHome from '../components/DashboardHome';
import UserProfile from '../components/UserProfile';
import UserFavorites from '../components/UserFavorites';
import UserApplications from '../components/UserApplications';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-light">
      <Sidebar isAdmin={false} />
      <div className="lg:ml-64 pt-20 lg:pt-0">
        <div className="p-6 lg:p-8 max-w-6xl mx-auto">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/favorites" element={<UserFavorites />} />
            <Route path="/applications" element={<UserApplications />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
