'use client';

/**
 * Global Error Boundary
 *
 * Ova komponenta hvata sve greške u aplikaciji i prikazuje fallback UI
 * Mora biti 'use client' jer error boundaries rade samo na klijentu
 */

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="text-center p-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              Nešto nije u redu
            </h1>
            <p className="text-slate-600 mb-6">
              Došlo je do neočekivane greške. Molimo pokušajte ponovo.
            </p>
            {process.env.NODE_ENV === 'development' && (
              <pre className="text-left bg-red-50 p-4 rounded-lg text-red-800 text-sm mb-6 max-w-lg overflow-auto">
                {error.message}
              </pre>
            )}
            <button
              onClick={() => reset()}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Pokušaj ponovo
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
