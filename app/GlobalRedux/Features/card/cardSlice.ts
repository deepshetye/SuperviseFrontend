import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FormState {
  formData: {
    cardNumber: string;
    expirationDate: string;
    cvv: string;
    name: string;
  };
  errors: { [key: string]: string };
}

const initialState: FormState = {
  formData: {
    cardNumber: '',
    expirationDate: '',
    cvv: '',
    name: '',
  },
  errors: {},
};

const cardSlice = createSlice({
  name: 'card',
  initialState,
  reducers: {
    setFormData(state, action: PayloadAction<FormState['formData']>) {
      state.formData = action.payload;
    },
    setErrors(state, action: PayloadAction<{ [key: string]: string }>) {
      state.errors = action.payload;
    },
  },
});

export const {
  setFormData,
  setErrors,
} = cardSlice.actions;

export default cardSlice.reducer;
