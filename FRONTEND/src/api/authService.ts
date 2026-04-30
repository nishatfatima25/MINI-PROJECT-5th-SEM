import api from "./api";

export const loginApi = (data: {
  email: string;
  password: string;
}) => api.post("/api/auth/login", data);

export const signupApi = (data: {
  name: string;
  email: string;
  password: string;
  role: string;
}) => api.post("/api/auth/signup", data);
