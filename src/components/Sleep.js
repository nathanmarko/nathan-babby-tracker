import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function Sleep({ babyData, setBabyData }) {
  const navigate = useNavigate();
  const [newSleep, setNewSleep] = useState({
    bedtime: '',
    wakeup: '',
    quality: 'bon',
    naps: [],
    notes: ''
  });

  const [newNap, setNewNap] = useState({ start: '', end: '' });

  const addNap = () => {
    if (newNap.start && newNap.end) {
      setNewSleep(prev => ({
        ...prev,
        naps: [...prev.naps, newNap]
      }));
      setNewNap({ start: '', end: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const sleep = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      ...newSleep
    };

    setBabyData(prev => ({
      ...prev,
      sleeps: [...prev.sleeps, sleep]
    }));

    setNewSleep({
      bedtime: '',
      wakeup: '',
      quality: 'bon',
      naps: [],
      notes: ''
    });

    alert('Session de sommeil enregistrée !');
  };

  return (
    <div className="sleep">
      <header className="page-header">
        <button onClick={() => navigate('/')} className="back-btn">
          <ArrowLeft size={24} />
        </button>
        <h1>Sommeil</h1>
        <div></div>
      </header>

      <div className="date-display">
        📅 Aujourd'hui - {new Date().toLocaleDateString('fr-FR')}
      </div>

      <div className="form-card">
        <h3>Session de Sommeil</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Coucher: 🌙</label>
            <input
              type="time"
              value={newSleep.bedtime}
              onChange={(e) => setNewSleep({...newSleep, bedtime: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Réveil: ☀️</label>
            <input
              type="time"
              value={newSleep.wakeup}
              onChange={(e) => setNewSleep({...newSleep, wakeup: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Qualité:</label>
            <select
              value={newSleep.quality}
              onChange={(e) => setNewSleep({...newSleep, quality: e.target.value})}
            >
              <option value="excellent">Excellent</option>
              <option value="bon">Bon</option>
              <option value="moyen">Moyen</option>
              <option value="difficile">Difficile</option>
            </select>
          </div>

          <div className="naps-section">
            <h4>Siestes</h4>
            <div className="nap-input">
              <input
                type="time"
                value={newNap.start}
                onChange={(e) => setNewNap({...newNap, start: e.target.value})}
                placeholder="Début"
              />
              <span>-</span>
              <input
                type="time"
                value={newNap.end}
                onChange={(e) => setNewNap({...newNap, end: e.target.value})}
                placeholder="Fin"
              />
              <button type="button" onClick={addNap} className="add-nap-btn">+</button>
            </div>
            
            <div className="naps-list">
              {newSleep.naps.map((nap, index) => (
                <div key={index} className="nap-item">
                  {nap.start} - {nap.end}
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Notes:</label>
            <input
              type="text"
              value={newSleep.notes}
              onChange={(e) => setNewSleep({...newSleep, notes: e.target.value})}
              placeholder="Réveil difficile, etc."
            />
          </div>

          <button type="submit" className="submit-btn">
            Enregistrer
          </button>
        </form>
      </div>

      <div className="current-status">
        <h3>Statut Actuel</h3>
        <div className="status-card">
          <p>😴 Dort depuis: 13h45</p>
          <p>⏱️ Durée: 45 minutes</p>
          <button className="wake-btn">Réveil</button>
        </div>
      </div>
    </div>
  );
}

export default Sleep;