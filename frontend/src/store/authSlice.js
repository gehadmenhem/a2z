import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiCalls from '../api/apiCalls';
export const checkAuth = createAsyncThunk('auth/check', async () => {
  const res = await apiCalls.checkifValidCookies() // this checks cookie
  console.log(res.data)
  return res.data;
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isAuthenticated: false,
    loading: true,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkAuth.fulfilled, (state, action) => {
        console.log(action.payload)
        state.user = action.payload;
        state.isAuthenticated = true;
        state.loading = false;
      })
      .addCase(checkAuth.rejected, (state) => {
        state.loading = false;
      });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
