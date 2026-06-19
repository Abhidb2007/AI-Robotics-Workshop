import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const submitEnquiry = async (data: { name: string; email: string; phone: string }) => {
  try {
    const response = await axios.post(`${API_URL}/enquiry`, data);
    return response.data;
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      throw new Error(err.response?.data?.message || 'Registration failed', { cause: err });
    }
    throw new Error('Network error or server is down', { cause: err });
  }
};
