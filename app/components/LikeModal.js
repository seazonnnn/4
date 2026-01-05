'use client';
import { useState } from 'react';

export default function LikeModal({ isOpen, onClose, onLike, resourceName, resourceType }) {
  const [liking, setLiking] = useState(false);

  const handleLike = async () => {
    setLiking(true);
    try {
      await onLike();
      onClose();
    } catch (error) {
      console.error('Like error:', error);
    } finally {
      setLiking(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content like-modal">
        <div className="modal-header">
          <h3>Like Required</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="like-modal-icon">
            <div className="heart-icon">♡</div>
          </div>
          
          <h4>Show Some Love!</h4>
          <p>
            You need to like <strong>{resourceName}</strong> before you can download it.
            This helps us understand what {resourceType}s our community loves most!
          </p>
          
          <div className="like-modal-buttons">
            <button 
              className="btn-like" 
              onClick={handleLike}
              disabled={liking}
            >
              {liking ? (
                <>
                  <div className="spinner-small"></div>
                  Liking...
                </>
              ) : (
                <>
                  <span className="heart-icon">♥</span>
                  Like & Download
                </>
              )}
            </button>
            <button className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}