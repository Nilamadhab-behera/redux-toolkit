import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from './App';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Provider } from 'react-redux';
import { store } from './store';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <HelmetProvider>
      <Provider store={store}>
        <AppRoutes />
      </Provider>
    </HelmetProvider>
  </BrowserRouter>
)
