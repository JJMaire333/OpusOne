import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

window.onerror = function(msg, url, lineNo, columnNo, error) {
  const errDiv = document.createElement('div');
  errDiv.style = 'position:fixed;top:0;left:0;width:100%;height:100%;background:black;color:red;padding:50px;z-index:9999;font-family:monospace;overflow:auto;';
  errDiv.innerHTML = `<h1>PLATFORM FATAL ERROR</h1><p>${msg}</p><pre>${error ? error.stack : ''}</pre>`;
  document.body.appendChild(errDiv);
  return false;
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
