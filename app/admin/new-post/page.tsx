'use client';

import { useState, useEffect } from 'react';
import PostForm from '../../../components/PostForm';

type Post = {
  id: string;
  title: string;
  summary: string;
  content: string;
};

export default function NewPostPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  // Pobieramy istniejące posty z localStorage
  useEffect(() => {
    const stored = localStorage.getItem('posts');
    if (stored) setPosts(JSON.parse(stored));
  }, []);

  const addPost = (post: Post) => {
    const updatedPosts = [post, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
  };

  return (
    <div>
      <PostForm onAddPost={addPost} />
    </div>
  );
}
