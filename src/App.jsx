import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000';

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [authorId, setAuthorId] = useState('');
  
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts();
    fetchUsers();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch(`${API_URL}/posts`);
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to fetch posts');
      }
      const data = await res.json();
      setPosts(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_URL}/users`);
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to fetch users');
      }
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const handleUserSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to create user');
      }
      alert(`User Created: ${data._id}`);
      setAuthorId(data._id); // Auto-fill author id for convenience
      setName('');
      setEmail('');
      setError(null);
      fetchUsers(); // Refresh users list for the dropdown
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content, author: authorId })
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to create post');
      }
      setTitle('');
      setContent('');
      setAuthorId('');
      setError(null);
      fetchPosts();
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <h1>Mongoose Relationships App</h1>
      
      {error && <div className="error-message" style={{color: 'red', padding: '10px', background: '#fee', border: '1px solid #fcc', marginBottom: '20px'}}>{error}</div>}

      
      <div className="form-section">
        <h2>Create User</h2>
        <form onSubmit={handleUserSubmit}>
          <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <button type="submit">Create User</button>
        </form>
      </div>

      <div className="form-section">
        <h2>Create Post</h2>
        <form onSubmit={handlePostSubmit}>
          <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
          <textarea placeholder="Content" value={content} onChange={e => setContent(e.target.value)} required />
          <select value={authorId} onChange={e => setAuthorId(e.target.value)} required>
            <option value="">Select an Author</option>
            {users.map(u => (
              <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
            ))}
          </select>
          <button type="submit">Create Post</button>
        </form>
      </div>

      <div className="posts-section">
        <h2>All Posts</h2>
        {posts.map(post => (
          <div key={post._id} className="post-card">
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <div className="author-info">
              <strong>Author:</strong> {post.author?.name || 'Unknown'} ({post.author?.email || 'N/A'})
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
