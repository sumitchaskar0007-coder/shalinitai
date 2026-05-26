import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AppProvider } from './context/AppContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
        <Toaster
          position="top-center"
          containerClassName="!top-2 sm:!top-4"
          toastOptions={{
            duration: 4000,
            className: 'dark:bg-gray-800 dark:text-white text-sm max-w-[90vw]',
          }}
        />
      </BrowserRouter>
    </AppProvider>
  );
}
