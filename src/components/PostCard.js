import React, { useState } from 'react';
import './PostCard.css';

const PostCard = ({ post, onVote, onComment }) => {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState([]);

  const handleVote = (type) => {
    onVote(post.id, type);
  };

  const handleComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now(),
        author: 'u/current_user',
        content: newComment,
        timestamp: 'now',
        upvotes: 0
      };
      setComments([...comments, comment]);
      setNewComment('');
      onComment(post.id);
    }
  };

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  return (
    <div className="post-card">
      <div className="post-votes">
        <button 
          className={`vote-button upvote ${post.isUpvoted ? 'active' : ''}`}
          onClick={() => handleVote('upvote')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 14l5-5 5 5z"/>
          </svg>
        </button>
        <span className="vote-count">{formatNumber(post.upvotes - post.downvotes)}</span>
        <button 
          className={`vote-button downvote ${post.isDownvoted ? 'active' : ''}`}
          onClick={() => handleVote('downvote')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 10l5 5 5-5z"/>
          </svg>
        </button>
      </div>
      
      <div className="post-content">
        <div className="post-header">
          <span className="subreddit">r/{post.subreddit}</span>
          <span className="author">Posted by {post.author}</span>
          <span className="timestamp">{post.timestamp}</span>
        </div>
        
        <h2 className="post-title">{post.title}</h2>
        
        {post.content && (
          <div className="post-text">{post.content}</div>
        )}
        
        {post.image && (
          <div className="post-image">
            <img src={post.image} alt="Post content" />
          </div>
        )}
        
        <div className="post-actions">
          <button 
            className="action-button"
            onClick={() => setShowComments(!showComments)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21.99 4c0-1.1-.89-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
            </svg>
            <span>{formatNumber(post.comments)} Comments</span>
          </button>
          
          <button className="action-button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
            </svg>
            <span>Share</span>
          </button>
          
          <button className="action-button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
            </svg>
            <span>Save</span>
          </button>
        </div>
        
        {showComments && (
          <div className="comments-section">
            <div className="add-comment">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="What are your thoughts?"
                className="comment-input"
              />
              <button 
                className="comment-submit"
                onClick={handleComment}
                disabled={!newComment.trim()}
              >
                Comment
              </button>
            </div>
            
            <div className="comments-list">
              {comments.map(comment => (
                <div key={comment.id} className="comment">
                  <div className="comment-header">
                    <span className="comment-author">{comment.author}</span>
                    <span className="comment-timestamp">{comment.timestamp}</span>
                  </div>
                  <div className="comment-content">{comment.content}</div>
                  <div className="comment-actions">
                    <button className="comment-vote upvote">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M7 14l5-5 5 5z"/>
                      </svg>
                    </button>
                    <span className="comment-vote-count">{comment.upvotes}</span>
                    <button className="comment-vote downvote">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M7 10l5 5 5-5z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostCard;
