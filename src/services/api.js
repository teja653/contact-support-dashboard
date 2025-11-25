import axios from 'axios';

// This file exports a configured axios instance. Because we cannot call hooks here
// directly, we'll create helper functions to attach interceptors from the app startup.

export const api = axios.create({
  baseURL: 'http://localhost:4000',
  timeout: 8000,
});

// Utility to install interceptors with external controls (setLoading, notify)
export function attachInterceptors({ setLoading, notify }){
  // Request interceptor: turn loader on
  api.interceptors.request.use((cfg) => {
    try{ setLoading(true); }catch(e){}
    return cfg;
  }, (err) => {
    try{ setLoading(false); }catch(e){}
    return Promise.reject(err);
  });

  // Response interceptor: turn loader off, catch errors
  api.interceptors.response.use((res) => {
    try{ setLoading(false); }catch(e){}
    return res;
  }, (err) => {
    try{ setLoading(false); }catch(e){}

    const message = err?.response?.data?.message || err.message || 'Unknown error';
    if(notify) notify(message, 'error');
    return Promise.reject(err);
  });
}
