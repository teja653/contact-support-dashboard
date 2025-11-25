import React from 'react';

export default function Loader(){
  return (
    <div className="loader-overlay">
      <div className="loader card">
        <strong>Loading...</strong>
        <div className="small-muted">Waiting for server response</div>
      </div>
    </div>
  );
}
