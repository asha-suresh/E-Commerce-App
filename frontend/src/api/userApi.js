import api from './client';

// user-service UserController — @RequestMapping("/api/user"), gateway route /api/user/**

/**
 * Find the signed-in user's id. The login response (AuthResponseDTO) only has { token, email }, and there is
 * no "current user" endpoint, so this falls back to GET /api/user/list and matches on email.
 */
export const findUserByEmail = async (email) => {
  const { data } = await api.get('/api/user/list');
  const users = Array.isArray(data) ? data : [];
  return users.find((u) => u?.email?.toLowerCase() === email?.toLowerCase()) ?? null;
};
