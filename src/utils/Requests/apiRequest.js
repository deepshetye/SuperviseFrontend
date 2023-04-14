import { message } from 'antd';
import axios from 'axios';
import { SERVER_URL } from 'config';

axios.defaults.baseURL = SERVER_URL;
const user = {
  token:
    typeof window !== 'undefined'
      ? window.localStorage.getItem('token')
      : false,
};

console.log('uesr', user.token);

export const postRequest = async (url, data, authToken) => {
  try {
    const response = await axios.post(url, data, {
      headers: { Authorization: authToken },
    });

    if (response.status === 200) {
      return response.data;
    } else {
      message.error(response.data.message || 'API call failed!');
    }

    return response.data;
  } catch (error) {
    message.error(error?.response?.data?.message || 'API call failed!');
    throw error;
  }
};

export const getRequest = async (url) => {
  try {
    const response = await axios.get(url, {
      headers: { Authorization: user?.token },
    });

    if (response.status === 200) {
      return response.data;
    } else {
      message.error(response.data.message || 'API call failed!');
    }

    return response.data;
  } catch (error) {
    message.error(error?.response?.data?.message || 'API call failed!');
    throw error;
  }
};
