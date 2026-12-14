import React, { useState, useEffect } from 'react';

const PokemonSearch = () => {
  const [searchUser, setSearchUser] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Log any errors to the console whenever "error" changes
  useEffect(() => {
    if (error) {
      console.error('Error fetching GitHub user:', error);
    }
  }, [error]);

  const handleSearch = async () => {
    if (!searchUser) return;

    setLoading(true);
    setError('');
    setUser(null);

    try {
     
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const response = await fetch(
        `https://api.github.com/users/${searchUser.toLowerCase()}`
      );

      if (!response.ok) {
        throw new Error('user not found');
      }

      const data = await response.json();
      setUser(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>GitHub User Search</h2>
      <input
        type="text"
        placeholder="Enter GitHub username"
        value={searchUser}
        onChange={(e) => setSearchUser(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {user && (
        <div style={{ marginTop: '1rem' }}>
          <h3>{user.name || user.login}</h3>
          <img
            src={user.avatar_url}
            alt={user.login}
            width="100"
      
          />
          <p>Location: {user.location || 'N/A'}</p>
          <p>Public Repos: {user.public_repos}</p>
        </div>
      )}
    </div>
  );
};

export default PokemonSearch;
