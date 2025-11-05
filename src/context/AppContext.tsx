import React, { createContext, useContext, useEffect, useState } from 'react';
import { databaseService } from '../database/DatabaseService';

interface AppContextType {
  isDatabaseReady: boolean;
  isLoading: boolean;
  error: string | null;
}

const AppContext = createContext<AppContextType>({
  isDatabaseReady: false,
  isLoading: true,
  error: null,
});

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: React.ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [isDatabaseReady, setIsDatabaseReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      setIsLoading(true);
      await databaseService.init();
      setIsDatabaseReady(true);
      setError(null);
    } catch (err) {
      console.error('Failed to initialize app:', err);
      setError('Failed to initialize the app. Please restart.');
      setIsDatabaseReady(false);
    } finally {
      setIsLoading(false);
    }
  };

  const value: AppContextType = {
    isDatabaseReady,
    isLoading,
    error,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};