// src/pages/DashboardPage.jsx
import { useSelector } from 'react-redux';
import Navbar from '../components/shared/Navbar';
import { Link } from 'react-router-dom';

const StatCard = ({ label, value, icon, color }) => (
  <div className={`bg-white rounded-xl p-6 border border-gray-100 shadow-sm`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
      </div>
      <div className="text-3xl">{icon}</div>
    </div>
  </div>
);

export default function DashboardPage() {
  const { user } = useSelector((s) => s.auth);

  const features = [
    { icon: '🔐', title: 'JWT Auth', desc: 'Access & Refresh tokens with auto-rotation', done: true },
    { icon: '📧', title: 'Email Verification', desc: 'Verify account via email link', done: true },
    { icon: '🔑', title: 'Forgot Password', desc: 'Secure reset via email token', done: true },
    { icon: '👥', title: 'Role-Based Access', desc: 'Admin / Moderator / User roles', done: true },
    { icon: '🛡️', title: 'Protected Routes', desc: 'Route-level auth guards in React', done: true },
    { icon: '🗄️', title: 'Prisma ORM', desc: 'PostgreSQL with Prisma schema & migrations', done: true },
    { icon: '📦', title: 'Redux Toolkit', desc: 'Global state management with slices', done: true },
    { icon: '🚀', title: 'Deployment Ready', desc: 'Vercel + Render configuration', done: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
          <h1 className="text-2xl font-bold mb-1">Welcome back, {user?.name}! 👋</h1>
          <p className="text-indigo-100 text-sm">
            {user?.isEmailVerified ? '✅ Email verified' : '⚠️ Email not verified — check your inbox'}
            {' · '}Role: <span className="font-semibold">{user?.role}</span>
          </p>
          {!user?.isEmailVerified && (
            <p className="mt-2 text-xs bg-white/20 rounded-lg px-3 py-2 inline-block">
              Please verify your email to unlock all features
            </p>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Your Role" value={user?.role} icon="🎭" color="text-indigo-600" />
          <StatCard label="Email Status" value={user?.isEmailVerified ? 'Verified' : 'Pending'} icon="📧"
            color={user?.isEmailVerified ? 'text-green-600' : 'text-yellow-600'} />
          <StatCard label="Account" value="Active" icon="✅" color="text-green-600" />
          <StatCard label="Security" value="Strong" icon="🔒" color="text-blue-600" />
        </div>

        {/* Feature Grid */}
        <h2 className="text-lg font-semibold text-gray-800 mb-4">✅ Implemented Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {features.map((f) => (
            <div key={f.title} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-gray-800 text-sm">{f.title}</h3>
              <p className="text-xs text-gray-500 mt-1">{f.desc}</p>
              {f.done && <span className="text-xs text-green-600 font-medium mt-2 inline-block">✓ Done</span>}
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="flex gap-4 flex-wrap">
          <Link to="/profile" className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
            Edit Profile
          </Link>
          {user?.role === 'ADMIN' && (
            <Link to="/admin" className="bg-red-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-red-700 transition">
              Admin Panel
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
