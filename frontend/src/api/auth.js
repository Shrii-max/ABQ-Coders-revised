import api from "./axios";

export const signup = (data) => {
  return api.post("/auth/signup", data);
};

export const login = (data) => {
  return api.post("/auth/login", data);
};

export const verifyOTP = (email, otp) => {
  return api.post("/auth/verify-otp", { email, otp });
};

export const resendOTP = (email) => {
  return api.post("/auth/resend-otp", { email });
};

export const logout = () => {
  return api.post("/auth/logout");
};

export const getMe = () => {
  return api.get("/auth/me");
};

export const refreshToken = () => {
  return api.post("/auth/refresh");
};
