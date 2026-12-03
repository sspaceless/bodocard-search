import { hydrateRoot } from 'react-dom/client';
import { App } from './App';

const root = document.getElementById('root');
if (!root) {
  throw new Error('Missing React root element');
}

hydrateRoot(root, <App />);
