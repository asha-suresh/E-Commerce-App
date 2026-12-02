import api from './client';

/** POST /api/auth/login { email, password } -> { token, email } */
export const login = (email, password) =>
  api.post('/api/auth/login', { email, password }).then((r) => r.data);

/** POST /api/auth/register { username, email, password } — used to create users so the password gets hashed. */
export const registerUser = ({ username, email, password }) =>
  api.post('/api/auth/register', { username, email, password }).then((r) => r.data);
