let container = null;
export function createNotifyContainer(){
  if(container) return container;
  container = document.createElement('div');
  container.id = 'toast-container';
  document.body.appendChild(container);
  return container;
}

export function notify(message = '', type = 'info', duration = 3000){
  const c = createNotifyContainer();
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerText = message;
  c.appendChild(el);
  setTimeout(()=>{
    el.style.opacity = '0';
    setTimeout(()=> el.remove(), 400);
  }, duration);
}
