import { useState } from 'react';

function Like() {
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
  };

  return (
    <button
      onClick={handleLike}
      style={{
        backgroundColor: liked ? '#ff6b6b' : '#f0f0f0',
        color: liked ? 'white' : 'black',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '16px',
        transition: 'all 0.3s ease'
      }}
    >
      {liked ? '❤️ Liked' : '🤍 Like'}
    </button>
  );
}

export default Like;