import React, { createContext, useState, useContext } from 'react';

const SurveyContext = createContext();

export const useSurvey = () => useContext(SurveyContext);

export const SurveyProvider = ({ children }) => {
  const [surveys, setSurveys] = useState([
    {
      id: '1',
      siteName: 'City Center Mall',
      clientName: 'ABC Corp',
      description: 'Initial structural survey',
      priority: 'High',
      date: '2026-07-18',
    },
    {
      id: '2',
      siteName: 'Downtown Plaza',
      clientName: 'XYZ Ltd',
      description: 'Safety inspection',
      priority: 'Normal',
      date: '2026-07-17',
    },
  ]);

  const [currentDraft, setCurrentDraft] = useState(null);
  
  // Global state for attachments collected from other drawer screens
  const [currentPhoto, setCurrentPhoto] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [currentContact, setCurrentContact] = useState(null);

  const addSurvey = (survey) => {
    setSurveys((prev) => [{ 
      ...survey, 
      id: Date.now().toString(),
      photo: currentPhoto,
      location: currentLocation,
      contact: currentContact
    }, ...prev]);
    // Reset after submit
    setCurrentPhoto(null);
    setCurrentLocation(null);
    setCurrentContact(null);
  };

  const deleteSurvey = (id) => {
    setSurveys((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <SurveyContext.Provider
      value={{
        surveys,
        addSurvey,
        deleteSurvey,
        currentDraft,
        setCurrentDraft,
        currentPhoto,
        setCurrentPhoto,
        currentLocation,
        setCurrentLocation,
        currentContact,
        setCurrentContact
      }}
    >
      {children}
    </SurveyContext.Provider>
  );
};
