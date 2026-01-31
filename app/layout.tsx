import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{ padding: '1rem 2rem', background: '#f5f5f5', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <Link href="/admin/new-post" style={{ fontWeight: 'bold', fontSize: '1.3rem', textDecoration: "none" }}>New Post</Link>
        </header>
        <main style={{ padding: '2rem' }}>{children}</main>
      </body>
    </html>
  );
}
