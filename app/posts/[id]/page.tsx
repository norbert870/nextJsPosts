'use client'; // ⚠️ konieczne

import { useParams } from 'next/navigation';

const posts = [
  { id: '1', title: 'First Post', content: 'Full content of the first post.' },
  { id: '2', title: 'Second Post', content: 'Full content of the second post.' },
  { id: '3', title: 'Third Post', content: 'Yet another post content.' },
];

export default function PostPage() {
  const params = useParams(); // hook klienta
  const post = posts.find(p => p.id === params?.id);

  if (!post) return <p>Post not found</p>;

  return (
    <div style={{
      maxWidth: '700px',
      margin: '2rem auto',
      background: '#fff',
      padding: '2rem',
      borderRadius: '12px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.05)'
    }}>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}
