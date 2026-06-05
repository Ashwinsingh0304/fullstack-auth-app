// src/pages/ProfilePage.jsx
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import Navbar from '../components/shared/Navbar';
import api from '../utils/axios';
import { fetchMe } from '../store/slices/authSlice';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);

  const { register: regProfile, handleSubmit: handleProfile, formState: { errors: errProfile } } = useForm({
    defaultValues: { name: user?.name },
  });
  const { register: regPwd, handleSubmit: handlePwd, watch, reset: resetPwd, formState: { errors: errPwd } } = useForm();
  const newPwd = watch('newPassword');

  const onUpdateProfile = async (data) => {
    setLoading(true);
    try {
      await api.put('/users/profile', data);
      await dispatch(fetchMe());
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Update failed');
    } finally { setLoading(false); }
  };

  const onChangePassword = async (data) => {
    setLoading(true);
    try {
      await api.put('/users/change-password', { currentPassword: data.currentPassword, newPassword: data.newPassword });
      toast.success('Password changed!');
      resetPwd();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed');
    } finally { setLoading(false); }
  };

  const tabs = [
    { id: 'profile', label: '👤 Profile' },
    { id: 'security', label: '🔒 Security' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-2xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h1>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-6 w-fit">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === t.id ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
              <div className="w-16 h-16 rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold">
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{user?.name}</p>
                <p className="text-sm text-gray-500">{user?.email}</p>
                <div className="flex gap-2 mt-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${user?.role === 'ADMIN' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {user?.role}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${user?.isEmailVerified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {user?.isEmailVerified ? 'Verified' : 'Not Verified'}
                  </span>
                </div>
              </div>
            </div>

            <form onSubmit={handleProfile(onUpdateProfile)} className="space-y-4">
              <div>
                <label className="label">Full Name</label>
                <input {...regProfile('name', { required: 'Name required' })} className="input-field" />
                {errProfile.name && <p className="error-text">{errProfile.name.message}</p>}
              </div>
              <div>
                <label className="label">Email</label>
                <input value={user?.email} disabled className="input-field bg-gray-50 cursor-not-allowed" />
                <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
              </div>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Change Password</h2>
            <form onSubmit={handlePwd(onChangePassword)} className="space-y-4">
              <div>
                <label className="label">Current Password</label>
                <input {...regPwd('currentPassword', { required: 'Required' })} type="password" className="input-field" />
                {errPwd.currentPassword && <p className="error-text">{errPwd.currentPassword.message}</p>}
              </div>
              <div>
                <label className="label">New Password</label>
                <input {...regPwd('newPassword', { required: 'Required', minLength: { value: 8, message: 'Min 8 chars' } })}
                  type="password" className="input-field" />
                {errPwd.newPassword && <p className="error-text">{errPwd.newPassword.message}</p>}
              </div>
              <div>
                <label className="label">Confirm New Password</label>
                <input {...regPwd('confirm', { required: 'Required', validate: (v) => v === newPwd || 'Passwords must match' })}
                  type="password" className="input-field" />
                {errPwd.confirm && <p className="error-text">{errPwd.confirm.message}</p>}
              </div>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Changing...' : 'Change Password'}
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
