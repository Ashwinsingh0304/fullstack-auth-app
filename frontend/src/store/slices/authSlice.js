// src/store/slices/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/axios';
import toast from 'react-hot-toast';

// ─── Thunks ───────────────────────────────────────────────────────────────────
export const registerUser = createAsyncThunk('auth/register', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/auth/register', data);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error || 'Registration failed');
  }
});

export const loginUser = createAsyncThunk('auth/login', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/auth/login', data);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error || 'Login failed');
  }
});

export const logoutUser = createAsyncThunk('auth/logout', async (_, { dispatch }) => {
  await api.post('/auth/logout').catch(() => {});
  dispatch(logout());
});

export const fetchMe = createAsyncThunk('auth/fetchMe', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/auth/me');
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error);
  }
});

// ─── Slice ────────────────────────────────────────────────────────────────────
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    accessToken: localStorage.getItem('accessToken') || null,
    isLoading: false,
    isInitialized: false,
    error: null,
  },
  reducers: {
    setCredentials: (state, { payload }) => {
      state.accessToken = payload.accessToken;
      localStorage.setItem('accessToken', payload.accessToken);
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      localStorage.removeItem('accessToken');
    },
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    // Register
    builder.addCase(registerUser.pending, (state) => { state.isLoading = true; state.error = null; });
    builder.addCase(registerUser.fulfilled, (state) => { state.isLoading = false; });
    builder.addCase(registerUser.rejected, (state, { payload }) => { state.isLoading = false; state.error = payload; });

    // Login
    builder.addCase(loginUser.pending, (state) => { state.isLoading = true; state.error = null; });
    builder.addCase(loginUser.fulfilled, (state, { payload }) => {
      state.isLoading = false;
      state.user = payload.user;
      state.accessToken = payload.accessToken;
      localStorage.setItem('accessToken', payload.accessToken);
    });
    builder.addCase(loginUser.rejected, (state, { payload }) => { state.isLoading = false; state.error = payload; });

    // FetchMe
    builder.addCase(fetchMe.pending, (state) => { state.isLoading = true; });
    builder.addCase(fetchMe.fulfilled, (state, { payload }) => {
      state.isLoading = false;
      state.user = payload.user;
      state.isInitialized = true;
    });
    builder.addCase(fetchMe.rejected, (state) => {
      state.isLoading = false;
      state.isInitialized = true;
      state.user = null;
      state.accessToken = null;
      localStorage.removeItem('accessToken');
    });
  },
});

export const { setCredentials, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
