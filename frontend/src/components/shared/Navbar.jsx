// src/components/shared/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../../store/slices/authSlice';
import toast from 'react-hot-toast';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    toast.success('Logged out');
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10 shadow-sm">
      <Link to="/dashboard" className="text-xl font-bold text-indigo-600">🔐 AuthSystem</Link>
      <div className="flex items-center gap-4">
        <Link to="/dashboard" className="text-sm text-gray-600 hover:text-indigo-600 transition">Dashboard</Link>
        <Link to="/profile" className="text-sm text-gray-600 hover:text-indigo-600 transition">Profile</Link>
        {user?.role === 'ADMIN' && (
          <Link to="/admin" className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium hover:bg-indigo-200 transition">
            Admin Panel
          </Link>
        )}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <span className="text-sm text-gray-700">{user?.name}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            user?.role === 'ADMIN' ? 'bg-red-100 text-red-700' :
            user?.role === 'MODERATOR' ? 'bg-yellow-100 text-yellow-700' :
            'bg-green-100 text-green-700'
          }`}>{user?.role}</span>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm text-gray-500 hover:text-red-500 transition border border-gray-200 px-3 py-1 rounded-lg hover:border-red-300"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
