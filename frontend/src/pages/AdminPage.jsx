// src/pages/AdminPage.jsx
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllUsers, updateUserRole, deleteUser, fetchStats } from '../store/slices/userSlice';
import Navbar from '../components/shared/Navbar';
import toast from 'react-hot-toast';

const ROLES = ['USER', 'MODERATOR', 'ADMIN'];

export default function AdminPage() {
  const dispatch = useDispatch();
  const { list: users = [], pagination, stats, isLoading } = useSelector((s) => s.users ?? {});
  const { user: currentUser } = useSelector((s) => s.auth);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const loadUsers = (p = 1, q = search) => {
    dispatch(fetchAllUsers({ page: p, limit: 10, search: q }));
  };

  useEffect(() => {
    dispatch(fetchStats());
    loadUsers();
  }, []);

  const handleRoleChange = async (userId, role) => {
    const result = await dispatch(updateUserRole({ id: userId, role }));
    if (updateUserRole.fulfilled.match(result)) toast.success('Role updated');
    else toast.error(result.payload || 'Failed');
  };

  const handleDelete = async (userId) => {
    if (!confirm('Delete this user?')) return;
    const result = await dispatch(deleteUser(userId));
    if (deleteUser.fulfilled.match(result)) toast.success('User deleted');
    else toast.error(result.payload || 'Failed');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    loadUsers(1, search);
  };

  const roleBadge = (role) => {
    const map = { ADMIN: 'bg-red-100 text-red-700', MODERATOR: 'bg-yellow-100 text-yellow-700', USER: 'bg-green-100 text-green-700' };
    return map[role] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin Panel</h1>
        <p className="text-gray-500 text-sm mb-6">Manage users, roles, and permissions</p>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Users', value: stats.totalUsers, icon: '👥', color: 'text-blue-600' },
              { label: 'Verified', value: stats.verifiedUsers, icon: '✅', color: 'text-green-600' },
              { label: 'Unverified', value: stats.unverifiedUsers, icon: '⏳', color: 'text-yellow-600' },
              { label: 'Admins', value: stats.adminCount, icon: '🛡️', color: 'text-red-600' },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">{s.label}</p>
                    <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                  </div>
                  <span className="text-2xl">{s.icon}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Search */}
        <form onSubmit={handleSearch} className="flex gap-3 mb-6">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field max-w-sm"
            placeholder="Search by name or email..."
          />
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700">Search</button>
          {search && (
            <button type="button" onClick={() => { setSearch(''); loadUsers(1, ''); }} className="px-4 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200">
              Clear
            </button>
          )}
        </form>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Role</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Joined</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                <tr><td colSpan={5} className="text-center py-8 text-gray-400">Loading...</td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-8 text-gray-400">No users found</td></tr>
              ) : users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold">
                        {u.name?.[0]?.toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{u.name}</p>
                        <p className="text-xs text-gray-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {u.id === currentUser?.id ? (
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${roleBadge(u.role)}`}>{u.role}</span>
                    ) : (
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                        className={`text-xs px-2 py-1 rounded-full font-medium border-0 outline-none cursor-pointer ${roleBadge(u.role)}`}
                      >
                        {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                      </select>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${u.isEmailVerified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {u.isEmailVerified ? 'Verified' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-gray-400">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    {u.id !== currentUser?.id && (
                      <button onClick={() => handleDelete(u.id)}
                        className="text-xs text-red-500 hover:text-red-700 hover:underline">
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          {pagination && pagination.pages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                Showing {(pagination.page - 1) * pagination.limit + 1}–{Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total}
              </p>
              <div className="flex gap-2">
                <button disabled={page === 1} onClick={() => { setPage(p => p - 1); loadUsers(page - 1); }}
                  className="px-3 py-1 text-sm rounded-lg bg-gray-100 disabled:opacity-40 hover:bg-gray-200">Previous</button>
                <button disabled={page === pagination.pages} onClick={() => { setPage(p => p + 1); loadUsers(page + 1); }}
                  className="px-3 py-1 text-sm rounded-lg bg-gray-100 disabled:opacity-40 hover:bg-gray-200">Next</button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
