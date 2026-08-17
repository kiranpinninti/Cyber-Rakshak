import axios from 'axios';
import type { ScanResult, ThreatStats, CommunityReport, ComplaintData, User } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cyber_rakshak_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  const lang = localStorage.getItem('rakshak_language') || 'en';
  config.headers['x-language'] = lang;
  return config;
});

export const authAPI = {
  register: async (userData: any): Promise<User> => {
    const res = await api.post('/auth/register', userData);
    return res.data;
  },
  login: async (credentials: any): Promise<User> => {
    const res = await api.post('/auth/login', credentials);
    return res.data;
  },
  getProfile: async (): Promise<User> => {
    const res = await api.get('/auth/profile');
    return res.data;
  },
  updateProfile: async (data: { fullName?: string; preferredLanguage?: string }): Promise<User> => {
    const res = await api.put('/auth/profile', data);
    return res.data;
  },
  changePassword: async (data: { currentPassword: string; newPassword: string }): Promise<{ message: string }> => {
    const res = await api.put('/auth/password', data);
    return res.data;
  },
};

export const scanAPI = {
  scanUrl: async (url: string): Promise<ScanResult> => {
    const res = await api.post('/scan/url', { url });
    return res.data.data;
  },
  scanIp: async (ip: string): Promise<ScanResult> => {
    const res = await api.post('/scan/ip', { ip });
    return res.data.data;
  },
  scanMessage: async (message: string): Promise<ScanResult> => {
    const res = await api.post('/scan/message', { message });
    return res.data.data;
  },
  scanUpi: async (upi: string): Promise<ScanResult> => {
    const res = await api.post('/scan/upi', { upi });
    return res.data.data;
  },
  scanPassword: async (password: string): Promise<ScanResult> => {
    const res = await api.post('/scan/password', { password });
    return res.data.data;
  },
  scanEmail: async (emailText: string): Promise<ScanResult> => {
    const res = await api.post('/scan/email', { emailText });
    return res.data.data;
  },
  scanJob: async (jobText: string): Promise<ScanResult> => {
    const res = await api.post('/scan/job', { jobText });
    return res.data.data;
  },
  scanLoan: async (loanText: string): Promise<ScanResult> => {
    const res = await api.post('/scan/loan', { loanText });
    return res.data.data;
  },
  scanScreenshot: async (screenshotText: string): Promise<ScanResult> => {
    const res = await api.post('/scan/screenshot', { screenshotText });
    return res.data.data;
  },
};

export const reportAPI = {
  createReport: async (reportData: any) => {
    const res = await api.post('/reports', reportData);
    return res.data;
  },
  getMyReports: async () => {
    const res = await api.get('/reports');
    return res.data;
  }
};

export const aiAdvisorAPI = {
  chat: async (prompt: string, chatHistory: any[] = [], language: string = 'en'): Promise<string> => {
    const res = await api.post('/ai/chat', { prompt, chatHistory, language });
    return res.data.data.reply;
  },
};

export const threatAPI = {
  getFeed: async (): Promise<{ stats: ThreatStats; recentReports: CommunityReport[] }> => {
    const res = await api.get('/threats/feed');
    return res.data.data;
  },
  reportScam: async (reportData: any): Promise<CommunityReport> => {
    const res = await api.post('/threats/report', reportData);
    return res.data.data;
  },
  upvote: async (id: string): Promise<CommunityReport> => {
    const res = await api.post(`/threats/report/${id}/upvote`);
    return res.data.data;
  },
};

export const incidentAPI = {
  generateComplaint: async (data: any): Promise<ComplaintData> => {
    const res = await api.post('/incident/generate-complaint', data);
    return res.data.data;
  },
};

export default api;
