import { useState } from 'react';

export default function TweetItem({ tweet, onDeleteTweet, onVoteTweet, onAddComment }) {
  const [showComments, setShowComments] = useState(false);
  const [commentAuteur, setCommentAuteur] = useState('');
  const [commentTexte, setCommentTexte] = useState('');

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (commentAuteur.trim() === '' || commentTexte.trim() === '') return;
    const nouveauComment = {
      id: Date.now(),
      auteur: commentAuteur,
      contenu: commentTexte,
      date: new Date().toLocaleString('fr-FR')
    };
    onAddComment && onAddComment(tweet.id, nouveauComment);
    setCommentAuteur('');
    setCommentTexte('');
  };

  return (
    <div className="tweet-item">
      <div className="tweet-header">
        <strong>@{tweet.auteur}</strong>
        <span className="tweet-time">{tweet.date}</span>
      </div>

      <p className="tweet-contenu">{tweet.contenu}</p>

      <div className="tweet-actions">
        <button className="vote-btn upvote" onClick={() => onVoteTweet(tweet.id, 'up')}>
          ▲
        </button>
        <span className="vote-score">{tweet.score || 0}</span>
        <button className="vote-btn downvote" onClick={() => onVoteTweet(tweet.id, 'down')}>
          ▼
        </button>

        <button className="delete-btn" onClick={() => onDeleteTweet(tweet.id)}>
          🗑 Supprimer
        </button>
      </div>

      <div className="tweet-comments">
        <button className="btn-toggle-comments" onClick={() => setShowComments(!showComments)}>
          💬 Voir les commentaires ({tweet.comments?.length || 0})
        </button>

        {showComments && (
          <>
            {tweet.comments && tweet.comments.length > 0 && (
              <div className="comments-list">
                {tweet.comments.map(c => (
                  <div key={c.id} className="comment-item">
                    <div className="comment-header">
                      <strong>@{c.auteur}</strong>
                      <span className="comment-time">{c.date}</span>
                    </div>
                    <p className="comment-contenu">{c.contenu}</p>
                  </div>
                ))}
              </div>
            )}

            <form className="comment-form" onSubmit={handleSubmitComment}>
              <input
                className="comment-auteur"
                placeholder="Votre nom"
                value={commentAuteur}
                onChange={(e) => setCommentAuteur(e.target.value)}
              />
              <textarea
                className="comment-texte"
                placeholder="Écrire un commentaire..."
                value={commentTexte}
                onChange={(e) => setCommentTexte(e.target.value)}
                rows={2}
              />
              <button className="btn-commenter" type="submit">Publier</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
