import React, { useState } from 'react';
import './AddPost.css';

const AddPost = ({ onAddPost }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    subreddit: '',
    image: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.trim()) {
      const newPost = {
        id: Date.now(),
        title: formData.title,
        content: formData.content,
        author: 'u/current_user',
        subreddit: formData.subreddit || 'general',
        timestamp: 'now',
        upvotes: 1,
        downvotes: 0,
        comments: 0,
        image: formData.image || null,
        isUpvoted: true,
        isDownvoted: false
      };
      
      onAddPost(newPost);
      setFormData({ title: '', content: '', subreddit: '', image: '' });
      setShowForm(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="add-post">
      {!showForm ? (
        <button 
          className="add-post-button"
          onClick={() => setShowForm(true)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
          </svg>
          Create Post
        </button>
      ) : (
        <form className="add-post-form" onSubmit={handleSubmit}>
          <div className="form-header">
            <h3>Create a post</h3>
            <button 
              type="button" 
              className="close-button"
              onClick={() => setShowForm(false)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
          </div>
          
          <div className="form-group">
            <label htmlFor="subreddit">Choose a community</label>
            <input
              type="text"
              id="subreddit"
              name="subreddit"
              value={formData.subreddit}
              onChange={handleChange}
              placeholder="r/community"
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="An interesting title"
              className="form-input"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="content">Text (optional)</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Text (optional)"
              className="form-textarea"
              rows="4"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="image">Image URL (optional)</label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="form-input"
            />
          </div>
          
          <div className="form-actions">
            <button 
              type="button" 
              className="cancel-button"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="submit-button"
              disabled={!formData.title.trim()}
            >
              Post
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AddPost;
