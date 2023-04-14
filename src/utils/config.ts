import axios from 'axios';

export const PATH = {
  sign_in: '/auth/signin',
};


export const axiosFetch = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});
