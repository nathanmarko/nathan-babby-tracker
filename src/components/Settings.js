import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Settings({ babyData, setBabyData }) {
  const navigate = useNavigate();
  const [babyName, setBabyName] = useState(babyData.name);
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  // Statistiques sur les données
  const getDataStats = () => {
    const totalEntries = babyData.feedings.length + babyData.sleeps.length + babyData.diapers.length;
    const lastUpdated = babyData.lastUpdated ? new Date(babyData.lastUpdated).toLocaleString('fr-FR') : 'Jamais';
    
    return { totalEntries, lastUpdated };
  };

  const stats = getDataStats();

  // Sauvegarder le nom du bébé
  const handleSaveName = () => {
    setBabyData(prev => ({
      ...prev,
      name: babyName
    }));
    alert('Nom sauvegardé !');
  };

  // Export simple
  const handleExport = () => {
    try {
      const dataStr = JSON.stringify(babyData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      
      const link = document.createElement('a');
      link.href = URL.createObjectURL(dataBlob);
      link.download = `baby-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      
      alert('Données exportées !');
    } catch (error) {
      alert('Erreur lors de l\'export');
      console.error(error);
    }
  };

  // Reset complet
  const handleReset = () => {
    localStorage.removeItem('baby-tracker-data');
    setBabyData({
      name: "Mon Bébé",
      feedings: [],
      sleeps: [],
      diapers: [],
      lastUpdated: null
    });
    setShowConfirmReset(false);
    alert('Toutes les données ont été supprimées.');
  };

  return (
    <div className="settings">
      <header className="page-header">
        <button onClick={() => navigate('/')} className="back-btn">
          ←
        </button>
        <h1>Paramètres</h1>
        <div></div>
      </header>

      <div className="settings-container">
        
        {/* Informations du bébé */}
        <div className="settings-section">
          <h3>👶 Informations du Bébé</h3>
          <div className="form-group">
            <label>Nom du bébé:</label>
            <div className="name-input-group">
              <input
                type="text"
                value={babyName}
                onChange={(e) => setBabyName(e.target.value)}
                placeholder="Mon Bébé"
              />
              <button onClick={handleSaveName} className="save-name-btn">
                💾
              </button>
            </div>
          </div>
        </div>

        {/* Statistiques des données */}
        <div className="settings-section">
          <h3>📊 Statistiques des Données</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Total d'entrées:</span>
              <span className="stat-value">{stats.totalEntries}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Repas enregistrés:</span>
              <span className="stat-value">{babyData.feedings.length}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Nuits de sommeil:</span>
              <span className="stat-value">{babyData.sleeps.length}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Couches changées:</span>
              <span className="stat-value">{babyData.diapers.length}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Dernière mise à jour:</span>
              <span className="stat-value small">{stats.lastUpdated}</span>
            </div>
          </div>
        </div>

        {/* Gestion des données */}
        <div className="settings-section">
          <h3>💾 Gestion des Données</h3>
          
          <button onClick={handleExport} className="action-button export">
            📥
            <div>
              <strong>Exporter les données</strong>
              <p>Télécharger un fichier de sauvegarde</p>
            </div>
          </button>

          <button 
            onClick={() => setShowConfirmReset(true)} 
            className="action-button danger"
          >
            🗑️
            <div>
              <strong>Réinitialiser l'application</strong>
              <p>Supprimer toutes les données (irréversible)</p>
            </div>
          </button>
        </div>

        {/* About */}
        <div className="settings-section">
          <h3>ℹ️ À Propos</h3>
          <div className="about-info">
            <p><strong>Baby Tracker</strong> v1.0</p>
            <p>Application de suivi pour bébé</p>
            <p>Développée avec React</p>
            <p>Données stockées localement</p>
          </div>
        </div>
      </div>

      {/* Modal de confirmation de reset */}
      {showConfirmReset && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>⚠️ Confirmer la Suppression</h3>
            <p>Êtes-vous sûr de vouloir supprimer toutes les données ?</p>
            <p><strong>Cette action est irréversible.</strong></p>
            <div className="modal-buttons">
              <button 
                onClick={() => setShowConfirmReset(false)}
                className="cancel-btn"
              >
                Annuler
              </button>
              <button 
                onClick={handleReset}
                className="confirm-btn"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Settings;

