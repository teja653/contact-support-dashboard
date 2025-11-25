import React from 'react';

export default function MessageRow({ m, onResolve, onDelete }){
  return (
    <tr>
      <td>{m.id}</td>
      <td>
        <div><strong>{m.name}</strong></div>
        <div className="small-muted">{m.email}</div>
      </td>
      <td>{m.type}</td>
      <td>{m.message?.slice(0,80)}{m.message?.length>80? '...':''}</td>
      <td>{new Date(m.createdAt).toLocaleString()}</td>
      <td>
        {m.resolved ? (
          <span className="small-muted">Resolved</span>
        ) : (
          <button onClick={()=>onResolve(m)} className="">Mark resolved</button>
        )}
      </td>
      <td>
        <button onClick={()=>onDelete(m)}>Delete</button>
      </td>
    </tr>
  );
}
