import API from "./axios.instance";
import {auth} from "@/lib/auth"

API.interceptors.request.use(
  async (config) => {
    const session = await auth();
    console.log("sessions ", session);

    if (session?.accessToken) {
      config.headers.Authorization = `Bearer ${session.accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized → maybe redirect to login");
    }
    return Promise.reject(error);
  }
);
