import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app/App';
import { ClubsProvider } from './context/ClubsContext';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ClubsProvider>
      <App />
    </ClubsProvider>
  </React.StrictMode>
);
