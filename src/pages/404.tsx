import * as React from 'react';
import { Link, HeadFC, PageProps } from 'gatsby';

const NotFoundPage: React.FC<PageProps> = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-[#0a3f3a] text-[#eafff5]">
      <p className="pines-eyebrow mb-3">404</p>
      <h1 className="font-brand font-bold text-4xl sm:text-5xl text-[#eafff5] mb-4">
        Page not found
      </h1>
      <p className="text-[#cdeee0] max-w-md mb-8">
        Sorry, we couldn&apos;t find what you were looking for.
        {process.env.NODE_ENV === 'development' && (
          <>
            <br />
            <span className="inline-block mt-2 text-sm text-[#8fd9b8]">
              Try creating a page in <code className="text-[#3be08f]">src/pages/</code>.
            </span>
          </>
        )}
      </p>
      <Link
        to="/"
        className="pines-chip inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#eafff5] hover:text-[#3be08f]"
      >
        <span>Go home</span>
        <span className="text-[#3be08f]" aria-hidden="true">
          &rarr;
        </span>
      </Link>
    </main>
  );
};

export default NotFoundPage;

export const Head: HeadFC = () => (
  <>
    <html lang="en" />
    <body className="antialiased bg-[#0a3f3a] text-[#eafff5]" />
    <meta name="theme-color" content="#0b3b3a" />
    <title>Not found</title>
  </>
);
