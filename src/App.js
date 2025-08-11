import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Feeding from './components/Feeding';
import Sleep from './components/Sleep';
import Diaper from './components/Diaper';
import Statistics from './components/Statistics';
import Settings from './components/Settings';
import Navigation from './components/Navigation';
import { saveData, loadData } from './utils/storage';
import { registerSW, requestNotificationPermission, initInstallPrompt } from './utils/pwa';
import './styles/App.css';

function App() {
  // Données par défaut pour éviter les erreurs
  const defaultData = {
    name: "Mon Bébé",
    feedings: [],
    sleeps: [],
    diapers: [],
    lastUpdated: null
  };

  const [babyData, setBabyData] = useState(defaultData);
  const [isLoading, setIsLoading] = useState(true);

  // Charger les données au démarrage
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const data = await loadData();
        // Vérifier que les données ont la bonne structure
        const validData = {
          name: data.name || defaultData.name,
          feedings: Array.isArray(data.feedings) ? data.feedings : defaultData.feedings,
          sleeps: Array.isArray(data.sleeps) ? data.sleeps : defaultData.sleeps,
          diapers: Array.isArray(data.diapers) ? data.diapers : defaultData.diapers,
          lastUpdated: data.lastUpdated || defaultData.lastUpdated
        };
        setBabyData(validData);
      } catch (error) {
        console.error('Erreur chargement données:', error);
        setBabyData(defaultData);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();
    
    // 🚀 NOUVEAU : Initialiser PWA
    registerSW();
    initInstallPrompt();
    
    // Demander permission notifications après 2 secondes
    setTimeout(() => {
      requestNotificationPermission();
    }, 2000);
    
  }, []);

  // Sauvegarder automatiquement quand les données changent
  useEffect(() => {
    if (!isLoading) {
      saveData(babyData);
    }
  }, [babyData, isLoading]);

  const updateBabyData = (newData) => {
    setBabyData(newData);
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <h2>👶 Baby Tracker</h2>
          <p>Chargement des données...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="app">
        <div className="app-container">
          <Routes>
            <Route path="/" element={<Dashboard babyData={babyData} />} />
            <Route path="/feeding" element={<Feeding babyData={babyData} setBabyData={updateBabyData} />} />
            <Route path="/sleep" element={<Sleep babyData={babyData} setBabyData={updateBabyData} />} />
            <Route path="/diaper" element={<Diaper babyData={babyData} setBabyData={updateBabyData} />} />
            <Route path="/statistics" element={<Statistics babyData={babyData} />} />
            <Route path="/settings" element={<Settings babyData={babyData} setBabyData={updateBabyData} />} />
          </Routes>
          <Navigation />
        </div>
      </div>
    </Router>
  );
}

export default App;

