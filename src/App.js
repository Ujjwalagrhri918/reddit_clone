import React, { useState } from 'react';
import Header from './components/Header';
import PostCard from './components/PostCard';
import AddPost from './components/AddPost';
import { posts as initialPosts } from './data/posts';
import './App.css';

function App() {
  const [posts, setPosts] = useState(initialPosts);

  const handleVote = (postId, voteType) => {
    setPosts(prevPosts => 
      prevPosts.map(post => {
        if (post.id === postId) {
          let newUpvotes = post.upvotes;
          let newDownvotes = post.downvotes;
          let newIsUpvoted = post.isUpvoted;
          let newIsDownvoted = post.isDownvoted;

          if (voteType === 'upvote') {
            if (post.isUpvoted) {
              // Remove upvote
              newUpvotes--;
              newIsUpvoted = false;
            } else {
              // Add upvote, remove downvote if exists
              if (post.isDownvoted) {
                newDownvotes--;
                newIsDownvoted = false;
              }
              newUpvotes++;
              newIsUpvoted = true;
            }
          } else if (voteType === 'downvote') {
            if (post.isDownvoted) {
              // Remove downvote
              newDownvotes--;
              newIsDownvoted = false;
            } else {
              // Add downvote, remove upvote if exists
              if (post.isUpvoted) {
                newUpvotes--;
                newIsUpvoted = false;
              }
              newDownvotes++;
              newIsDownvoted = true;
            }
          }

          return {
            ...post,
            upvotes: newUpvotes,
            downvotes: newDownvotes,
            isUpvoted: newIsUpvoted,
            isDownvoted: newIsDownvoted
          };
        }
        return post;
      })
    );
  };

  const handleComment = (postId) => {
    setPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === postId 
          ? { ...post, comments: post.comments + 1 }
          : post
      )
    );
  };

  const handleAddPost = (newPost) => {
    setPosts(prevPosts => [newPost, ...prevPosts]);
  };

  return (
    <div className="App">
      <Header />
      <div className="main-content">
        <div className="content-container">
          <div className="posts-section">
            <AddPost onAddPost={handleAddPost} />
            {posts.map(post => (
              <PostCard
                key={post.id}
                post={post}
                onVote={handleVote}
                onComment={handleComment}
              />
            ))}
          </div>
          
          <div className="sidebar">
            <div className="sidebar-card">
              <h3>About Reddit Clone</h3>
              <p>
                A Reddit-like social media platform where you can share posts, 
                vote on content, and engage in discussions with the community.
              </p>
              <div className="sidebar-stats">
                <div className="stat">
                  <span className="stat-number">{posts.length}</span>
                  <span className="stat-label">Posts</span>
                </div>
                <div className="stat">
                  <span className="stat-number">
                    {posts.reduce((total, post) => total + post.comments, 0)}
                  </span>
                  <span className="stat-label">Comments</span>
                </div>
              </div>
            </div>
            
            <div className="sidebar-card">
              <h3>Popular Communities</h3>
              <div className="community-list">
                <div className="community-item">
                  <span className="community-name">r/programming</span>
                  <span className="community-members">2.1M members</span>
                </div>
                <div className="community-item">
                  <span className="community-name">r/pics</span>
                  <span className="community-members">30.2M members</span>
                </div>
                <div className="community-item">
                  <span className="community-name">r/gaming</span>
                  <span className="community-members">42.1M members</span>
                </div>
                <div className="community-item">
                  <span className="community-name">r/books</span>
                  <span className="community-members">20.8M members</span>
                </div>
                <div className="community-item">
                  <span className="community-name">r/food</span>
                  <span className="community-members">22.3M members</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
