import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import Stripe from 'stripe';

interface Subscriptions {
  subscriptions: Stripe.Subscription[];
  currentUserSubscription: string;
}

const initialState: Subscriptions = {
  subscriptions: [],
  currentUserSubscription: '',
};

const subscriptionSlice = createSlice({
  name: 'subscription',
  initialState,
  reducers: {
    setSubscriptions(
      state,
      action: PayloadAction<Subscriptions['subscriptions']>
    ) {
      state.subscriptions = action.payload;
    },
    setCurrentUserSubscription(
      state,
      action: PayloadAction<Subscriptions['currentUserSubscription']>
    ) {
      state.currentUserSubscription = action.payload;
    },
  },
});

export const { setSubscriptions, setCurrentUserSubscription } =
  subscriptionSlice.actions;

export default subscriptionSlice.reducer;
