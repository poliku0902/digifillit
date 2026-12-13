import React, { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import SignInScreen from './components/SignInScreen.jsx';
import HomePage from './components/HomePage.jsx';
import TuklasSalitaPage from './components/TuklasSalitaPage.jsx';
import PanTitikAnPage from './components/PanTitikAnPage.jsx';
import ResultaPage from './components/ResultaPage.jsx';
import { CHARACTERS } from './data/characters.js';
import { LOCATIONS } from './data/locations.js';
import {
  createStudentId,
  loadAppState,
  saveAppState,
} from './utils/storage.js';

export default function App() {
  const [appState, setAppState] = useState(() => loadAppState());
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  const activeStudent = appState.activeStudentId
    ? appState.students[appState.activeStudentId] || null
    : null;

  const selectedCharacter = activeStudent
    ? CHARACTERS.find((c) => c.id === activeStudent.characterId) || null
    : null;

  const selectedLocation = activeStudent
    ? LOCATIONS.find((l) => l.id === activeStudent.locationId) || null
    : null;

  const handleSignIn = (profile) => {
    const id = createStudentId(profile);
    setAppState((prev) => {
      const existing = prev.students[id];
      const studentRecord = existing
        ? {
            ...existing,
            profile,
            lastSignedInAt: new Date().toISOString(),
          }
        : {
            id,
            profile,
            signedInAt: new Date().toISOString(),
            lastSignedInAt: new Date().toISOString(),
            characterId: null,
            locationId: null,
            tuklasSalitaAnswers: {},
            panTitikAnAnswers: {},
          };
      return {
        ...prev,
        activeStudentId: id,
        students: {
          ...prev.students,
          [id]: studentRecord,
        },
      };
    });
    setCurrentView('home');
  };

  const handleSelectExistingStudent = (studentId) => {
    setAppState((prev) => ({
      ...prev,
      activeStudentId: studentId,
    }));
    setCurrentView('home');
  };

  const handleSignOut = () => {
    setAppState((prev) => ({
      ...prev,
      activeStudentId: null,
    }));
    setCurrentView('home');
  };

  const updateActiveStudent = (updater) => {
    setAppState((prev) => {
      const id = prev.activeStudentId;
      if (!id || !prev.students[id]) return prev;
      return {
        ...prev,
        students: {
          ...prev.students,
          [id]: updater(prev.students[id]),
        },
      };
    });
  };

  const handleSelectCharacter = (characterId) => {
    updateActiveStudent((s) => ({
      ...s,
      characterId,
    }));
  };

  const handleSelectLocation = (locationId) => {
    updateActiveStudent((s) => ({
      ...s,
      locationId,
    }));
  };

  const handleRecordTuklasAnswer = (record) => {
    updateActiveStudent((s) => {
      // Never allow overwriting an already-answered question (strict 1-attempt rule)
      if (s.tuklasSalitaAnswers?.[record.itemId]) return s;
      return {
        ...s,
        tuklasSalitaAnswers: {
          ...s.tuklasSalitaAnswers,
          [record.itemId]: record,
        },
      };
    });
  };

  const handleSaveWordDefinition = (record) => {
    updateActiveStudent((s) => ({
      ...s,
      panTitikAnAnswers: {
        ...s.panTitikAnAnswers,
        [record.wordId]: record,
      },
    }));
  };

  const existingStudentsList = Object.values(appState.students || {}).sort(
    (a, b) => new Date(b.lastSignedInAt || 0) - new Date(a.lastSignedInAt || 0)
  );

  // Dynamic background: Filipino heroes subtle watercolor by default, or selected location artwork
  const bgImageUrl = selectedLocation
    ? `url("${selectedLocation.image}")`
    : 'url("./assets/bayani-bg.jpg")';

  return (
    <div className="app-shell">
      <div
        className={`bg-layer ${
          selectedLocation ? 'location-active' : 'bayani-default'
        }`}
        style={{ backgroundImage: bgImageUrl }}
        aria-hidden="true"
      />
      <div
        className={`bg-veil ${selectedLocation ? '' : 'bayani-veil'}`}
        style={
          selectedLocation ? { background: selectedLocation.overlay } : undefined
        }
        aria-hidden="true"
      />

      <div className="app-content">
        <Header
          student={activeStudent}
          selectedCharacter={selectedCharacter}
          currentView={currentView}
          onGoHome={() => setCurrentView('home')}
          onSignOut={handleSignOut}
        />

        <main className="main-container">
          {!activeStudent ? (
            <SignInScreen
              existingStudents={existingStudentsList}
              onSignIn={handleSignIn}
              onSelectExisting={handleSelectExistingStudent}
            />
          ) : currentView === 'home' ? (
            <HomePage
              student={activeStudent}
              selectedCharacter={selectedCharacter}
              selectedLocation={selectedLocation}
              onSelectCharacter={handleSelectCharacter}
              onSelectLocation={handleSelectLocation}
              onNavigate={setCurrentView}
            />
          ) : currentView === 'tuklas-salita' ? (
            <TuklasSalitaPage
              student={activeStudent}
              onRecordAnswer={handleRecordTuklasAnswer}
              onBackHome={() => setCurrentView('home')}
              onGoResulta={() => setCurrentView('resulta')}
            />
          ) : currentView === 'pan-titik-an' ? (
            <PanTitikAnPage
              student={activeStudent}
              onSaveWordDefinition={handleSaveWordDefinition}
              onBackHome={() => setCurrentView('home')}
              onGoResulta={() => setCurrentView('resulta')}
            />
          ) : (
            <ResultaPage
              student={activeStudent}
              onBackHome={() => setCurrentView('home')}
            />
          )}
        </main>
      </div>
    </div>
  );
}
