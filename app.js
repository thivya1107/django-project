import { useState, useEffect } from 'react';

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/posts')
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  const addPost = (e) => {
    e.preventDefault();

    fetch('http://localhost:5000/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content })
    }).then(() => {
      setPosts([...posts, { title, content }]);
      setTitle('');
      setContent('');
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Simple Blog</h2>

      <form onSubmit={addPost}>
        <input
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        /><br /><br />

        <textarea
          placeholder="Content"
          value={content}
          onChange={e => setContent(e.target.value)}
        /><br /><br />

        <button type="submit">Add Post</button>
      </form>

      <hr />

      {posts.map((p, i) => (
        <div key={i}>
          <h3>{p.title}</h3>
          <p>{p.content}</p>
        </div>
      ))}
    </div>
  );
}

export default App;