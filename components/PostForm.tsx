'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Post = {
  id: string;
  title: string;
  summary: string;
  content: string;
};

type Props = {
  onAddPost: (post: Post) => void;
};

export default function PostForm({ onAddPost }: Props) {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !summary || !content) return alert('Please fill all fields');

    const newPost: Post = {
      id: Date.now().toString(),
      title,
      summary,
      content,
    };

    onAddPost(newPost);

    setTitle('');
    setSummary('');
    setContent('');

    router.push('/');
  };

  return (
    <form onSubmit={handleSubmit} style={{
      display: 'flex',
      flexDirection: 'column',
      maxWidth: '600px',
      margin: '2rem auto',
      padding: '2rem',
      background: '#fff',
      borderRadius: '12px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
      gap: '1rem'
    }}>
      <h2>Add New Post</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ padding: '0.5rem', fontSize: '1rem', borderRadius: '6px', border: '1px solid #ccc' }}
      />
      <input
        type="text"
        placeholder="Summary"
        value={summary}
        onChange={e => setSummary(e.target.value)}
        style={{ padding: '0.5rem', fontSize: '1rem', borderRadius: '6px', border: '1px solid #ccc' }}
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={e => setContent(e.target.value)}
        rows={6}
        style={{ padding: '0.5rem', fontSize: '1rem', borderRadius: '6px', border: '1px solid #ccc' }}
      />
      <button type="submit" style={{
        padding: '0.7rem 1rem',
        backgroundColor: '#4caf50',
        color: 'white',
        fontWeight: 'bold',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer'
      }}>
        Add Post
      </button>
    </form>
  );
}
