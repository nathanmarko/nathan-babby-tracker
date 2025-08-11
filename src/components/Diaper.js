import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function Diaper({ babyData, setBabyData }) {
  const navigate = useNavigate();
  const [newDiaper, setNewDiaper] = useState({
    time: '',
    type: 'urine',
    consistency: 'normale',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const diaper = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      ...newDiaper
    };

    setBabyData(prev => ({
      ...prev,
      diapers: [...prev.diapers, diaper]
    }));

    // Réinitialiser le formulaire
    setNewDiaper({
      time: '',
      type: 'urine',
      consistency: 'normale',
      notes: ''
    });

    alert('Changement de couche enregistré !');
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'urine': return '💧';
      case 'selle': return '💩';
      case 'mixte': return '🔄';
      default: return '👶';
    }
  };

  return (
    <div className="diaper">
      <header className="page-header">
        <button onClick={() => navigate('/')} className="back-btn">
          <ArrowLeft size={24} />
        </button>
        <h1>Couches</h1>
        <div></div>
      </header>

      <div className="date-display">
        📅 Aujourd'hui - {new Date().toLocaleDateString('fr-FR')}
      </div>

      <div className="form-card">
        <h3>Changement</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Heure: 🕐</label>
            <input
              type="time"
              value={newDiaper.time}
              onChange={(e) => setNewDiaper({...newDiaper, time: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Type:</label>
            <div className="type-buttons">
              <button
                type="button"
                className={`type-btn ${newDiaper.type === 'urine' ? 'active' : ''}`}
                onClick={() => setNewDiaper({...newDiaper, type: 'urine'})}
              >
                💧 Urine
              </button>
              <button
                type="button"
                className={`type-btn ${newDiaper.type === 'selle' ? 'active' : ''}`}
                onClick={() => setNewDiaper({...newDiaper, type: 'selle'})}
              >
                💩 Selle
              </button>
              <button
                type="button"
                className={`type-btn ${newDiaper.type === 'mixte' ? 'active' : ''}`}
                onClick={() => setNewDiaper({...newDiaper, type: 'mixte'})}
              >
                🔄 Mixte
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Consistance:</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  value="normale"
                  checked={newDiaper.consistency === 'normale'}
                  onChange={(e) => setNewDiaper({...newDiaper, consistency: e.target.value})}
                />
                Normale
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  value="liquide"
                  checked={newDiaper.consistency === 'liquide'}
                  onChange={(e) => setNewDiaper({...newDiaper, consistency: e.target.value})}
                />
                Liquide
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  value="dure"
                  checked={newDiaper.consistency === 'dure'}
                  onChange={(e) => setNewDiaper({...newDiaper, consistency: e.target.value})}
                />
                Dure
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  value="autre"
                  checked={newDiaper.consistency === 'autre'}
                  onChange={(e) => setNewDiaper({...newDiaper, consistency: e.target.value})}
                />
                Autre
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>Notes:</label>
            <input
              type="text"
              value={newDiaper.notes}
              onChange={(e) => setNewDiaper({...newDiaper, notes: e.target.value})}
              placeholder="RAS"
            />
          </div>

          <button type="submit" className="submit-btn">
            Enregistrer
          </button>
        </form>
      </div>

      <div className="history-card">
        <h3>Historique</h3>
        <div className="history-list">
          {babyData.diapers.length === 0 ? (
            <p className="no-data">Aucun changement enregistré</p>
          ) : (
            babyData.diapers.slice(-5).reverse().map(diaper => (
              <div key={diaper.id} className="history-item">
                <span className="icon">
                  {getTypeIcon(diaper.type)}
                </span>
                <span className="time">{diaper.time}</span>
                <span className="details">
                  {diaper.type} ({diaper.consistency})
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Diaper;

