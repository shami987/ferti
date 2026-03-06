import { API_BASE_URL, EXPO_PUBLIC_API_BASE_URL } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';

// API Configuration
export const API_CONFIG = {
  BASE_URL: (EXPO_PUBLIC_API_BASE_URL || API_BASE_URL || 'http://localhost:3001/api').replace(/\/+$/, ''),
  ENDPOINTS: {
    AUTH: {
      REGISTER: '/auth/register',
      LOGIN: '/auth/login',
      LOGOUT: '/auth/logout',
      PROFILE: '/auth/profile',
      CHANGE_PASSWORD: '/auth/change-password',
      FORGOT_PASSWORD: '/auth/forgot-password',
      RESET_PASSWORD: '/auth/reset-password',
      VERIFY_RESET_CODE: '/auth/verify-reset-code',
      RESEND_RESET_CODE: '/auth/resend-reset-code',
    },
    PATIENT_PROFILE: {
      GET: '/patient-profile',
      UPDATE: '/patient-profile',
    },
    OTP: {
      SEND: '/auth/send-otp',
      VERIFY: '/auth/verify-otp',
      RESEND: '/auth/resend-otp',
    },
    GMAIL: {
      LOGIN: '/auth/gmail/login',
    },
    CYCLES: {
      LIST: '/cycles',
      CREATE: '/cycles',
      PREDICTED: '/cycles/predicted',
      BY_ID: (id: string) => `/cycles/${id}`,
    },
  },
};

// Helper function to make API calls
export const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_CONFIG.BASE_URL}${endpoint}`;
  
  const token = await AsyncStorage.getItem('authToken');
  const defaultOptions: RequestInit = { headers: { 'Content-Type': 'application/json' } };

  const mergedOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  };

  try {
    console.log('apiCall request', {
      url,
      method: mergedOptions.method || 'GET',
      hasBody: Boolean(mergedOptions.body),
    });
    const response = await fetch(url, mergedOptions);
    const text = await response.text();
    let data: any = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { raw: text };
    }
    console.log('apiCall response', {
      url,
      status: response.status,
      ok: response.ok,
      message: data?.message,
    });
    if (!response.ok) {
      const err: any = new Error(data?.message || `Request failed with status ${response.status}`);
      (err as any).status = response.status;
      (err as any).data = data;
      throw err;
    }
    return data;
  } catch (error) {
    console.error('API call error:', error);
    throw error;
  }
};
