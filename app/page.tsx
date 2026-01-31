'use client';

import { useState, useEffect } from 'react';
import './globals.css';

type Post = {
  id: string;
  title: string;
  summary: string;
  content: string;
};

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editSummary, setEditSummary] = useState('');
  const [editContent, setEditContent] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('posts');
    if (stored) setPosts(JSON.parse(stored));
  }, []);

  const savePosts = (updatedPosts: Post[]) => {
    setPosts(updatedPosts);
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
  };

  const deletePost = (id: string) => {
    const updatedPosts = posts.filter(p => p.id !== id);
    savePosts(updatedPosts);
  };

  const startEdit = (post: Post) => {
    setEditingId(post.id);
    setEditTitle(post.title);
    setEditSummary(post.summary);
    setEditContent(post.content);
  };

  const saveEdit = () => {
    if (!editingId) return;
    const updatedPosts = posts.map(p => 
      p.id === editingId ? { ...p, title: editTitle, summary: editSummary, content: editContent } : p
    );
    savePosts(updatedPosts);
    setEditingId(null);
  };

  return (
      <div className="container">
      <h1>My Blog</h1>

      {posts.length === 0 && <p>No posts yet</p>}

      {posts.map(post => (
        <div key={post.id} className="postCard">
          {editingId === post.id ? (
            <>
              <input
                value={editTitle}
                onChange={e => setEditTitle(e.target.value)}
                className="inputField"
              />
              <input
                value={editSummary}
                onChange={e => setEditSummary(e.target.value)}
                className="inputField"
              />
              <textarea
                value={editContent}
                onChange={e => setEditContent(e.target.value)}
                rows={4}
                className="textareaField"
              />
              <div className="buttonGroup">
                <button onClick={saveEdit} className="button saveButton">Save</button>
                <button onClick={() => setEditingId(null)} className="button cancelButton">Cancel</button>
              </div>
            </>
          ) : (
            <>
              <h2 className="postTitle">{post.title}</h2>
              <p className="postSummary">{post.summary}</p>
              <p className="postContent">{post.content}</p>
              <div className="buttonGroup">
                <button onClick={() => startEdit(post)} className="button editButton">Edit</button>
                <button onClick={() => deletePost(post.id)} className="button deleteButton">Delete</button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
