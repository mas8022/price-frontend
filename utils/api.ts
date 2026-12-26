import axios, { AxiosResponse } from "axios";
import toast from "react-hot-toast";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  withCredentials: true,
});

api.interceptors.response.use((res: AxiosResponse) => {
  if (res.data.message) {
    if (res.data.status >= 300) {
      toast.error(res.data.message);
    } else {
      toast.success(res.data.message);
    }
  }

  return res.data;
});

export default api;
