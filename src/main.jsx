import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import Particulier from './pages/Particulier';
import Pro from './pages/Pro';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/particulier/*" element={<Particulier />} />
      <Route path="/pro/*" element={<Pro />} />
    </Routes>
  </BrowserRouter>
);
