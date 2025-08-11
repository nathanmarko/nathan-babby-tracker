import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard({ babyData }) {
  const navigate = useNavigate();
  
  // Vérifications de sécurité pour éviter les erreurs
  const feedings = babyData?.feedings || [];
  const sleeps = babyData?.sleeps || [];
  const diapers = babyData?.diapers || [];
  
  // Obtenir les dernières activités (avec vérifications)
  const lastFeeding = feedings.length > 0 ? feedings[feedings.length - 1] : null;
  const lastSleep = sleeps.length > 0 ? sleeps[sleeps.length - 1] : null;
  const lastDiaper = diapers.length > 0 ? diapers[diapers.length - 1] : null;

  const getCurrentTime = () => {
    return new Date().toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Baby Tracker</h1>
        <button 
          className="settings-icon-btn"
          onClick={() => navigate('/settings')}
          title="Paramètres"
        >
          ⚙️
        </button>
      </header>

      <div className="baby-info">
        <h2>👶 {babyData?.name || "Mon Bébé"}</h2>
        <p className="date">📅 {getCurrentTime()}</p>
      </div>

      <div className="summary-card">
        <h3>Résumé Rapide</h3>
        <div className="summary-item">
          <span>🍼 Dernier repas:</span>
          <span>{lastFeeding ? lastFeeding.time : 'Aucun'}</span>
        </div>
        <div className="summary-item">
          <span>😴 Dernier sommeil:</span>
          <span>{lastSleep ? lastSleep.bedtime : 'Aucun'}</span>
        </div>
        <div className="summary-item">
          <span>👶 Dernière couche:</span>
          <span>{lastDiaper ? lastDiaper.time : 'Aucune'}</span>
        </div>
      </div>

      <div className="quick-actions">
        <h3>Actions Rapides</h3>
        <div className="action-buttons">
          <button 
            className="action-btn feeding"
            onClick={() => navigate('/feeding')}
          >
            🍼<br/>Repas
          </button>
          <button 
            className="action-btn sleep"
            onClick={() => navigate('/sleep')}
          >
            😴<br/>Dodo
          </button>
          <button 
            className="action-btn diaper"
            onClick={() => navigate('/diaper')}
          >
            👶<br/>Couche
          </button>
          <button 
            className="action-btn stats"
            onClick={() => navigate('/statistics')}
          >
            📊<br/>Stats
          </button>
        </div>
      </div>

      <div className="recommendation-card">
        <h3>💡 Recommandation</h3>
        <p>Prochain repas dans 2h (vers 16h30)</p>
      </div>
    </div>
  );
}

export default Dashboard;


