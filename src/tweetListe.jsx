import TweetItem from './tweetItem';

export default function TweetListe({ tweets, onDeleteTweet, onVoteTweet, onAddComment }) {
  if (tweets.length === 0) {
    return (
      <div className="tweet-liste">
        <p className="aucun-tweet">Aucun tweet pour le moment. Soyez le premier à en créer un!</p>
      </div>
    );
  }

  const tweetsTriés = [...tweets].sort((a, b) => (b.score || 0) - (a.score || 0));

  return (
    <div className="tweet-liste">
      <h2>Tweets ({tweets.length})</h2>
      <div className="tweets-container">
        {tweetsTriés.map(tweet => (
          <TweetItem
            key={tweet.id}
            tweet={tweet}
            onDeleteTweet={onDeleteTweet}
            onVoteTweet={onVoteTweet}
            onAddComment={onAddComment}
          />
        ))}
      </div>
    </div>
  );
}
