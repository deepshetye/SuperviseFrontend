import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isPaywallPopupOpen: true,
  isCreditCardPopupOpen: false,
  isCheckoutPopupOpen: false,
};

const popupSlice = createSlice({
  name: 'popup',
  initialState,
  reducers: {
    openPaywallPopup: (state) => {
      state.isPaywallPopupOpen = true;
    },
    closePaywallPopup: (state) => {
      state.isPaywallPopupOpen = false;
    },
    openCreditCardPopup: (state) => {
      state.isCreditCardPopupOpen = true;
    },
    closeCreditCardPopup: (state) => {
      state.isCreditCardPopupOpen = false;
    },
    openCheckoutPopup: (state) => {
      state.isCheckoutPopupOpen = true;
    },
    closeCheckoutPopup: (state) => {
      state.isCheckoutPopupOpen = false;
    },
  },
});

export const {
  openPaywallPopup,
  closePaywallPopup,
  openCreditCardPopup,
  closeCreditCardPopup,
  openCheckoutPopup,
  closeCheckoutPopup,
} = popupSlice.actions;

export default popupSlice.reducer;
