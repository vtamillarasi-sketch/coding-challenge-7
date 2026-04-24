import React, { useState } from "react";
import "./InstaCard.css";

const InstaCard = () => {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(1048);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  // ❤️ Like function
  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  // 💬 Add comment
  const handleComment = () => {
    if (comment.trim() === "") return;
    setComments([...comments, comment]);
    setComment("");
  };

  // 📤 Share function
  const handleShare = () => {
    alert("Post shared!");
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="logo">OIC</span>
      </div>

      <img
        src="https://images.unsplash.com/photo-1505691938895-1758d7feb511"
        alt="room"
        className="card-image"
      />

      <div className="card-actions">
        <span onClick={handleLike} style={{ cursor: "pointer" }}>
          {liked ? "❤️" : "🤍"}
        </span>

        <span>💬</span>

        <span onClick={handleShare} style={{ cursor: "pointer" }}>
          📤
        </span>
      </div>

      <p className="likes">{likes} likes</p>

      <p className="caption">
        Just a minimal aesthetic workspace setup ✨
      </p>

      {/* 💬 Comment Section */}
      <div className="comment-box">
        <input
          type="text"
          placeholder="Add comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button onClick={handleComment}>Post</button>
      </div>

      <div className="comments">
        {comments.map((c, index) => (
          <p key={index}>💬 {c}</p>
        ))}
      </div>
    </div>
  );
};

export default InstaCard;