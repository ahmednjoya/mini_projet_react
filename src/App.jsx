import { useState } from 'react'
import './App.css'
import TweetFormulaireCreation from './tweetFormulaireCreation'
import TweetListe from './tweetListe'

function App() {
  const [tweets, setTweets] = useState([]);

  const ajouterTweet = (nouveauTweet) => {
    setTweets([nouveauTweet, ...tweets]);
  };

  const supprimerTweet = (id) => {
    setTweets(tweets.filter(tweet => tweet.id !== id));
  };

  const voterTweet = (id, direction) => {
    setTweets(tweets.map(tweet => {
      if (tweet.id === id) {
        const currentScore = tweet.score || 0;
        let newScore;
        
        if (direction === 'up') {
          newScore = currentScore + 1;
        } else if (direction === 'down') {
          newScore = currentScore === 0 ? 0 : currentScore - 1;
        }
        
        return { ...tweet, score: newScore };
      }
      return tweet;
    }));
  };

  const ajouterCommentaire = (id, commentaire) => {
    setTweets(tweets.map(tweet => {
      if (tweet.id === id) {
        const comments = tweet.comments ? [...tweet.comments, commentaire] : [commentaire];
        return { ...tweet, comments };
      }
      return tweet;
    }));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Tweeter IPSSI</h1>
        <p>Un mini-projet pour apprendre React</p>
      </header>

      <main className="app-main">
        <TweetFormulaireCreation onAjouterTweet={ajouterTweet} />
        <TweetListe
          tweets={tweets}
          onDeleteTweet={supprimerTweet}
          onVoteTweet={voterTweet}
          onAddComment={ajouterCommentaire}
        />
      </main>
    </div>
  )
}

export default App
