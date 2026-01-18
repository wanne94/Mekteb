import { Suspense } from 'react';
import { RegisterForm } from './RegisterForm';

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo i Header */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/mekteb-logo.png"
              alt="Mekteb Logo"
              width={80}
              height={80}
              className="object-contain"
            />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Mekteb</h1>
          <p className="text-muted-foreground mt-2">
            Sistem za upravljanje mektebom
          </p>
        </div>

        {/* Register Form */}
        <Suspense fallback={<div>Loading...</div>}>
          <RegisterForm />
        </Suspense>

        {/* Footer */}
        <p className="text-center text-sm text-muted-foreground">
          © 2025 Mekteb. Sva prava zadržana.
        </p>
      </div>
    </div>
  );
}
