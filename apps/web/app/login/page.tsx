import { Suspense } from 'react';
import { BookOpen } from 'lucide-react';
import { LoginForm } from './LoginForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo i Header */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-primary text-primary-foreground p-4 rounded-full">
              <BookOpen className="h-12 w-12" />
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Mekteb</h1>
          <p className="text-muted-foreground mt-2">
            Sistem za upravljanje mektebom
          </p>
        </div>

        {/* Login Form */}
        <Suspense fallback={<div>Loading...</div>}>
          <LoginForm />
        </Suspense>

        {/* Footer */}
        <p className="text-center text-sm text-muted-foreground">
          © 2025 Mekteb. Sva prava zadržana.
        </p>
      </div>
    </div>
  );
}
