/**
 * Custom Error Page (Pages Router)
 *
 * Minimalna error stranica koja ne koristi React context
 * Potrebna za kompatibilnost sa Next.js build procesom
 */

import { NextPageContext } from 'next';
import Link from 'next/link';

interface ErrorProps {
  statusCode?: number;
}

function Error({ statusCode }: ErrorProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#f8fafc',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h1
          style={{
            fontSize: '4rem',
            fontWeight: 'bold',
            color: '#cbd5e1',
            marginBottom: '1rem',
          }}
        >
          {statusCode || 'Error'}
        </h1>
        <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>
          {statusCode
            ? statusCode === 404
              ? 'Stranica nije pronađena'
              : 'Došlo je do greške na serveru'
            : 'Došlo je do greške'}
        </p>
        <Link
          href="/"
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            backgroundColor: '#2563eb',
            color: 'white',
            borderRadius: '0.5rem',
            textDecoration: 'none',
          }}
        >
          Vrati se na početnu
        </Link>
      </div>
    </div>
  );
}

Error.getInitialProps = ({ res, err }: NextPageContext): ErrorProps => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  return { statusCode };
};

export default Error;
