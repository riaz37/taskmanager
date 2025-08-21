'use client';

import React from 'react';
import { useLoading } from '@/lib/contexts/loading-context';
import { Loader2 } from 'lucide-react';

const GlobalLoading: React.FC = () => {
  const { isLoading, loadingMessage } = useLoading();

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex flex-col items-center space-y-4 p-6 bg-card rounded-lg shadow-lg border">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm font-medium text-muted-foreground">
          {loadingMessage}
        </p>
      </div>
    </div>
  );
};

export default GlobalLoading; 