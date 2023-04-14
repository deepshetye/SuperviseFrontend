'use client';

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { axiosFetch } from '@utils/config';
import { SERVER_URL } from 'config';

import { GlobalState } from '../../store';
export interface WaitlistStateTypes {
  loading: boolean
  success: boolean
}

export const joinWaitlist = createAsyncThunk(
  'waitlist/create',
  async (payload: {
    email: string
    full_name: string
    company_name: string
    company_size: string
    company_website: string
    phone_number: string
  }, { rejectWithValue }) => {
    try {
      const response = await axiosFetch.post(
        `${SERVER_URL}/user/waitlist/create`,
        payload,
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data);
    }
  },
);


export const waitlistSlice = createSlice({
  name: 'waitlist',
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
    builder.addCase(joinWaitlist.fulfilled, (state) => {
      state.success = true;
      state.loading = false;
    });
    builder.addCase(joinWaitlist.rejected, (state) => {
      state.success = false;
      state.loading = false;
    });
    builder.addCase(joinWaitlist.pending, (state) => {
      state.loading = true;
    });
  },
});

export const { reset } = waitlistSlice.actions;

export const waitlistSelector = (state: GlobalState) => state.waitlist;
