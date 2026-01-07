import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import { GoogleOAuthProvider } from '@react-oauth/google';

const CLIENT_ID = "1000702056069-bi1r1barc16lfupl6eqrc76n9uk75ode.apps.googleusercontent.com";

createRoot(document.getElementById('root')).render(
  
    <GoogleOAuthProvider clientId={CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>

);
