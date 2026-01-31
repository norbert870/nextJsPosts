import Link from 'next/link';

type Post = {
  id: string;
  title: string;
  summary: string;
};

type Props = {
  post: Post;
};

export default function PostCard({ post }: Props) {
  return (
    <div style={{
      padding: '1rem',
      border: '1px solid #ddd',
      borderRadius: '10px',
      background: '#fff',
      boxShadow: '2px 4px 10px rgba(0,0,0,0.05)',
      transition: 'transform 0.2s',
    }}>
      <h3>{post.title}</h3>
      <p>{post.summary}</p>
      <Link href={`/posts/${post.id}`} style={{ color: '#4caf50', fontWeight: 500 }}>Read more →</Link>
    </div>
  );
}
