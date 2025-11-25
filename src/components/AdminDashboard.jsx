import React, { useEffect, useState } from 'react';
import { api, attachInterceptors } from '../services/api';
import { useLoader } from '../context/LoaderContext';
import MessageRow from './MessageRow';
import { notify } from '../utils/notify';

export default function AdminDashboard(){
  const [messages, setMessages] = useState([]);
  const { setLoading } = useLoader();

  useEffect(()=>{
    attachInterceptors({ setLoading, notify });
    fetchMessages();
  }, []);

  async function fetchMessages(){
    try{
      const res = await api.get('/messages?_sort=createdAt&_order=desc');
      setMessages(res.data || []);
    }catch(err){
      console.error(err);
    }
  }

  async function handleResolve(m){
    try{
      await api.patch(`/messages/${m.id}`, { resolved: true });
      notify('Marked as resolved', 'success');
      setMessages(prev => prev.map(x => x.id === m.id ? { ...x, resolved: true } : x));
    }catch(err){
      console.error(err);
    }
  }

  async function handleDelete(m){
   // if(!confirm('Delete this message?')) return;
    try{
      await api.delete(`/messages/${m.id}`);
      notify('Deleted', 'info');
      setMessages(prev => prev.filter(x => x.id !== m.id));
    }catch(err){
      console.error(err);
    }
  }

  return (
    <div className="card">
      <h2>Admin Dashboard</h2>
      <div style={{overflowX:'auto'}}>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Contact</th>
              <th>Type</th>
              <th>Message</th>
              <th>Created</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {messages.length === 0 ? (
              <tr><td colSpan={7}>No messages found</td></tr>
            ) : (
              messages.map(m => (
                <MessageRow key={m.id} m={m} onResolve={handleResolve} onDelete={handleDelete} />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
