import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import 'antd/dist/reset.css'; // if antd v4: 'antd/dist/antd.css'
import './index.css';

const root = createRoot(document.getElementById('root'));
root.render(<App />);
