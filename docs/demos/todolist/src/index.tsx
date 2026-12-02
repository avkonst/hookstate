import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
// optional, defaults are almost always right
import { configure } from '@hookstate/core';

configure({
    interceptDependencyListsMode: "always",
    isDevelopmentMode: import.meta.env.DEV
})

import App from './App';

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
