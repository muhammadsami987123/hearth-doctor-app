import React from 'react';
import { AuthProvider } from './src/hooks/useAuth';
import { AppNavigator } from './src/utils/navigation';

export default function App() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
