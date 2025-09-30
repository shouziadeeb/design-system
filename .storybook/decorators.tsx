import React from 'react';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import '../src/index.css';

export const decorators = [
  (Story) => (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <div className="min-h-screen bg-background">
        <Story />
      </div>
      <Toaster />
    </ThemeProvider>
  ),
]; 