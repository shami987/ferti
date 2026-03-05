import { API_BASE_URL, EXPO_PUBLIC_API_BASE_URL } from '@env';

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
    },
    OTP: {
      SEND: '/auth/send-otp',
      VERIFY: '/auth/verify-otp',
      RESEND: '/auth/resend-otp',
    },
    GMAIL: {
      LOGIN: '/auth/gmail/login',
    },
  },
};

// Helper function to make API calls
export const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_CONFIG.BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const mergedOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, mergedOptions);
    const text = await response.text();
    let data: any = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { raw: text };
    }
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
