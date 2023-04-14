'use client';

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { axiosFetch, PATH } from '@utils/config';
import { SERVER_URL } from 'config';

import { GlobalState } from '../../store';
export interface WaitlistStateTypes {
  loading: boolean
  success: boolean
}

export const userSignin = createAsyncThunk(
  'auth/signin',
  async (payload: {
    email: string
    password: string
  }, { rejectWithValue }) => {
    try {
      const response = await axiosFetch.post(
        `${SERVER_URL}${PATH.sign_in}`,
        payload,
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data);
    }
  },
);


export const waitlistSlice = createSlice({
  name: 'auth',
  initialState: {
    loading: false,
    success: false,
  },
  reducers: {
    reset: () => ({
      loading: false,
      success: false,
    }),
  },
  extraReducers: (builder) => {
    builder.addCase(userSignin.fulfilled, (state) => {
      state.success = true;
      state.loading = false;
    });
    builder.addCase(userSignin.rejected, (state) => {
      state.success = false;
      state.loading = false;
    });
    builder.addCase(userSignin.pending, (state) => {
      state.loading = true;
    });
  },
});

export const { reset } = waitlistSlice.actions;

export const waitlistSelector = (state: GlobalState) => state.waitlist;
