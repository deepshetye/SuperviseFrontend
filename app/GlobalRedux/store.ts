'use client';

import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import cardReducer from './Features/card/cardSlice';
import memberReducer from './Features/member/memberSlice';
import modalReducer from './Features/modal/modalSlice';
import popupReducer from './Features/popup/popupSlice';
import subscriptionReducer from './Features/subscriptions/subscriptionsSlice';
import {
  waitlistSlice,
  WaitlistStateTypes,
} from './Features/waitlist/waitlistSlice';

export interface GlobalState {
  waitlist: WaitlistStateTypes;
}

const persistConfig = {
  key: 'root',
  storage: storage,
  blacklist: ['waitlist'],
};

export const rootReducers = combineReducers({
  waitlist: waitlistSlice.reducer,
  modal: modalReducer,
  members: memberReducer,
  popup: popupReducer,
  card: cardReducer,
  subscription: subscriptionReducer,
});
const persistedReducer = persistReducer(persistConfig, rootReducers);

const makeStore = () =>
  configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }),
    devTools: false,
  });

export const store = makeStore();

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

// export const wrapper = createWrapper(makeStore, { debug: false });
