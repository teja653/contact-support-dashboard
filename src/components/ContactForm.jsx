import React, { useState, useEffect } from 'react';
import { api, attachInterceptors } from '../services/api';
import { useLoader } from '../context/LoaderContext';
import { notify } from '../utils/notify';

export default function ContactForm(){
  const [form, setForm] = useState({ name:'', email:'', type:'general', message:'' });
  const { setLoading } = useLoader();

  // Attach interceptors once on mount
  useEffect(()=>{
    attachInterceptors({ setLoading, notify });
  }, [setLoading]);

  function onChange(e){
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e){
    e.preventDefault();
    if(!form.name || !form.email || !form.message){
      notify('Please fill required fields', 'error');
      return;
    }

    try{
      const payload = { ...form, resolved: false, createdAt: new Date().toISOString() };
      await api.post('/messages', payload);
      notify('Message submitted — our support will contact you', 'success');
      setForm({ name:'', email:'', type:'general', message:'' });
    }catch(err){
      // notify handled by interceptor, but we can add local fallback
      console.error(err);
    }
  }

  return (
    <div className="card">
      <h2>Contact Support</h2>
      <form onSubmit={onSubmit}>
        <div className="form-row">
          <div className="col">
            <label className="small-muted">Name</label>
            <input name="name" value={form.name} onChange={onChange} placeholder="Your name" />
          </div>
          <div className="col">
            <label className="small-muted">Email</label>
            <input name="email" value={form.email} onChange={onChange} placeholder="you@company.com" />
          </div>
        </div>

        <div style={{marginBottom:12}}>
          <label className="small-muted">Type of issue</label>
          <select name="type" value={form.type} onChange={onChange}>
            <option value="general">General</option>
            <option value="billing">Billing</option>
            <option value="technical">Technical</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div style={{marginBottom:12}}>
          <label className="small-muted">Message</label>
          <textarea name="message" value={form.message} onChange={onChange} rows={6}></textarea>
        </div>

        <button className="primary" type="submit">Send Message</button>
      </form>
    </div>
  );
}
