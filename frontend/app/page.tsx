'use client';

import React, { Suspense, lazy } from 'react';
import { useAuth } from '@/lib/contexts/auth-context';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

// Lazy load components
const AuthForm = lazy(() => import('@/components/auth/AuthForm'));
const Dashboard = lazy(() => import('@/components/dashboard/Dashboard'));

export default function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      }>
        <AuthForm />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    }>
      <Dashboard />
    </Suspense>
  );
}
