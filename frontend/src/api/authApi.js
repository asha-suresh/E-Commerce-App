import api from './client';

// Endpoints from user-service AuthController (@RequestMapping("/api/auth")),
// reached through the API gateway route USER-SERVICE: /api/auth/**

/** POST /api/auth/login  body: LoginRequestDTO { email, password }  -> AuthResponseDTO { token, email } */
export const login = (email, password) =>
  api.post('/api/auth/login', { email, password }).then((r) => r.data);

/** POST /api/auth/register  body: RegisterRequestDTO { username, email, password }  -> plain text */
export const register = ({ username, email, password }) =>
  api.post('/api/auth/register', { username, email, password }).then((r) => r.data);

/** PUT /api/auth/forget/{email}  -> sends a 6-digit OTP to the user's email (valid 5 minutes) */
export const forgotPassword = (email) =>
  api.put(`/api/auth/forget/${encodeURIComponent(email)}`);

/** POST /api/auth/otp  body: VerifyOtpRequestDTO { email, otp }  -> generates and sends a NEW otp */
export const resendOtp = (email) =>
  api.post('/api/auth/otp', { email, otp: 0 }).then((r) => r.data);

/**
 * PUT /api/auth/reset/{email}/{otp}  body: ResetPasswordDto { email, otp, newPassword }
 * The service reads email/otp from the body; the path values are sent too because the mapping requires them.
 */
export const resetPassword = ({ email, otp, newPassword }) =>
  api.put(
    `/api/auth/reset/${encodeURIComponent(email)}/${otp}`,
    { email, otp: Number(otp), newPassword }
  );
