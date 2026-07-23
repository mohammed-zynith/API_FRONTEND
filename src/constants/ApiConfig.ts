// IMPORTANT: Change this to your computer's local IP address when testing on physical device
// e.g., "http://192.168.1.5:8000"
// For Android Emulator use: "http://10.0.2.2:8000"
// For iOS Simulator use: "http://localhost:8000"
export const API_BASE_URL = "http://192.168.88.14:8000/api/v1";

export const API_ENDPOINTS = {
  LOGIN: "/auth/login/",
  SIGNUP: "/auth/signup/",
  VERIFY_OTP: "/auth/verify-otp/",
  RESEND_OTP: "/auth/resend-otp/",
  GOOGLE_LOGIN: "/auth/google-login/",
  PASSWORD_RESET: "/auth/password-reset/",
  PASSWORD_RESET_VERIFY: "/auth/password-reset/verify/",
  PASSWORD_RESET_CONFIRM: "/auth/password-reset/confirm/",
  PROFILE: "/auth/profile/",
  CHANGE_PASSWORD: "/auth/change-password/",
  LOGOUT: "/auth/logout/",
  TOKEN_REFRESH: "/auth/token/refresh/",
};
