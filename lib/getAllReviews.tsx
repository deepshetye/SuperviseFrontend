// import { getRequest } from '@utils/Requests/apiRequest';
import { SERVER_URL } from 'config';

const url = `${SERVER_URL}/user/get-revisions`;
const user = {
  token: typeof window !== 'undefined' ? window.localStorage.getItem('token') : false,
};

export default async function getAllReviews() {
  const response = await fetch(url, { headers:{ Authorization: `Bearer ${user.token}` } });
  // const response = await getRequest('/user/get-revisions');
  // console.log('responseponse', response);
  // if (!response.ok) throw new Error('Failed to get reviews');
  return response.json();
}
