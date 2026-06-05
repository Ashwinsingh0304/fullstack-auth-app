// src/pages/ResetPasswordPage.jsx
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import api from '../utils/axios';
import toast from 'react-hot-toast';

export default function ResetPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async (data) => {
    if (!token) return toast.error('Invalid reset link');
    setLoading(true);
    try {
      await api.post(`/auth/reset-password?token=${token}`, { password: data.password });
      setDone(true);
      toast.success('Password reset! Please log in.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">🔒</div>
          <h1 className="text-2xl font-bold text-gray-900">Reset Password</h1>
        </div>
        {done ? (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-center">
            ✅ Password reset! Redirecting to login...
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="label">New Password</label>
              <input {...register('password', { required: 'Required', minLength: { value: 8, message: 'Min 8 chars' } })}
                type="password" className="input-field" placeholder="New password" />
              {errors.password && <p className="error-text">{errors.password.message}</p>}
            </div>
            <div>
              <label className="label">Confirm New Password</label>
              <input {...register('confirm', { required: 'Required', validate: (v) => v === password || 'Passwords do not match' })}
                type="password" className="input-field" placeholder="Confirm new password" />
              {errors.confirm && <p className="error-text">{errors.confirm.message}</p>}
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
