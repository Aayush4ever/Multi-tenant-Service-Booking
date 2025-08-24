import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:4000',
  withCredentials: true // send/receive cookies
});

export type Role = 'customer' | 'provider';

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export async function signup(data: {
  name: string; email: string; password: string; role: Role;
}) {
  const res = await api.post('/auth/signup', data);
  return res.data.user as User;
}

export async function login(data: { email: string; password: string }) {
  const res = await api.post('/auth/login', data);
  return res.data.user as User;
}

export async function me() {
  const res = await api.get('/auth/me');
  return res.data.user as User;
}

export async function logout() {
  await api.post('/auth/logout');
}