import api from './client';

// user-service UserController — @RequestMapping("/api/user")

/** GET /api/user/list -> User[] */
export const listUsers = () => api.get('/api/user/list').then((r) => (Array.isArray(r.data) ? r.data.filter(Boolean) : []));

/** GET /api/user/search/{id} -> User */
export const getUser = (id) => api.get(`/api/user/search/${id}`).then((r) => r.data);

/**
 * PUT /api/user/update/{id}  body: UpdateUserDTO
 * { username, address, email, gender, dateOfBirth, phoneNumber:int }
 * Note: the service does not change the email.
 */
export const updateUser = (id, dto) => api.put(`/api/user/update/${id}`, dto).then((r) => r.data);

/** DELETE /api/user/delete/{id} */
export const deleteUser = (id) => api.delete(`/api/user/delete/${id}`).then((r) => r.data);
