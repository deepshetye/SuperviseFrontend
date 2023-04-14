import axios from 'axios';
import { SERVER_URL } from 'config';

// import Cookies from 'js-cookie';
axios.defaults.baseURL = SERVER_URL;
// axios.defaults.headers = {
//   Authorization : `Bearer ${localStorage.getItem('token')}`,
// };
const postReq = (url, data) => {
  return axios.post(url, data, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });
};

const putReq = (url, data, authToken) =>
  axios.put(url, data, { headers: { Authorization: authToken } });

const patchReq = (url, data, authToken) =>
  axios.patch(url, data, { headers: { Authorization: authToken } });

const getReq = (url) => {
  return axios.get(url, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });
};

const setDefault = (token) => {
  localStorage.setItem('token', token);
  axios.defaults.headers = {
    Authorization: `Bearer ${token}`,
  };
};
// eslint-disable-next-line @typescript-eslint/default-param-last
const deleteReq = (url, data = null, headerData) =>
  axios.delete(url, { headers: { Authorization: headerData }, params: data });

export { deleteReq, getReq, patchReq, postReq, putReq, setDefault };

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401 || error?.response?.status === 403) {
      if (
        error?.response?.data?.error === 'Invalid segment encoding' ||
        error?.response?.data?.error === 'revoked token' ||
        error?.response?.data?.error === 'Signature verification raised' ||
        error?.response?.data?.error === 'nil user'
      ) {
        const path = window.location.pathname.split('/');
        if (path.length >= 3) {
          // Cookies.remove(`${path[2]}`);
          window.location.href = window.location.origin + '/sign-in';
        }
        // if (Cookies.get('authToken')) {
        //   Cookies.remove('authToken');
        //   window.location.href = window.location.origin + '/sign-in';
        // }
      }
      // message.error(error)
      return Promise.reject(error);
    }
    if (
      error?.response?.status === 401 ||
      error?.response?.status === 400 ||
      error?.response?.status === 404 ||
      error?.response?.status === 422 ||
      error?.response?.status === 500
    ) {
      return Promise.reject(error);
    }
    return Promise.reject(error);
  },
);
