import React, { createContext, useContext, useState, useEffect } from 'react';

const SavedContext = createContext();

export const SavedProvider = ({ children }) => {
  const [savedEpisodeIds, setSavedEpisodeIds] = useState(() => {
    const saved = localStorage.getItem('abtalks_saved_episodes');
    return saved ? JSON.parse(saved) : ["ep-mona-kattan"];
  });

  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('abtalks_saved_episodes', JSON.stringify(savedEpisodeIds));
  }, [savedEpisodeIds]);

  const toggleSaveEpisode = (id) => {
    setSavedEpisodeIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const isSaved = (id) => savedEpisodeIds.includes(id);

  return (
    <SavedContext.Provider value={{
      savedEpisodeIds,
      toggleSaveEpisode,
      isSaved,
      isSavedDrawerOpen,
      setIsSavedDrawerOpen
    }}>
      {children}
    </SavedContext.Provider>
  );
};

export const useSaved = () => useContext(SavedContext);
