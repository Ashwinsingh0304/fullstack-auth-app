// src/store/slices/userSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/axios';

export const fetchAllUsers = createAsyncThunk('users/fetchAll', async (params = {}, { rejectWithValue }) => {
  try {
    const res = await api.get('/admin/users', { params });
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error);
  }
});

export const updateUserRole = createAsyncThunk('users/updateRole', async ({ id, role }, { rejectWithValue }) => {
  try {
    const res = await api.patch(`/admin/users/${id}/role`, { role });
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error);
  }
});

export const deleteUser = createAsyncThunk('users/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/admin/users/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error);
  }
});

export const fetchStats = createAsyncThunk('users/fetchStats', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/admin/stats');
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error);
  }
});

const userSlice = createSlice({
  name: 'users',
  initialState: { list: [], pagination: null, stats: null, isLoading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.pending, (state) => { state.isLoading = true; })
      .addCase(fetchAllUsers.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.list = payload.users;
        state.pagination = payload.pagination;
      })
      .addCase(fetchAllUsers.rejected, (state, { payload }) => { state.isLoading = false; state.error = payload; })

      .addCase(updateUserRole.fulfilled, (state, { payload }) => {
        const idx = state.list.findIndex((u) => u.id === payload.user.id);
        if (idx !== -1) state.list[idx] = { ...state.list[idx], ...payload.user };
      })

      .addCase(deleteUser.fulfilled, (state, { payload }) => {
        state.list = state.list.filter((u) => u.id !== payload);
      })

      .addCase(fetchStats.fulfilled, (state, { payload }) => { state.stats = payload; });
  },
});

export default userSlice.reducer;
