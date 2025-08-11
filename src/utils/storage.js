import { saveToFirebase, loadFromFirebase } from './firebaseService';

const STORAGE_KEY = 'baby-tracker-data';

// Sauvegarder les données (local + Firebase)
export const saveData = async (data) => {
  try {
    // Sauvegarde locale
    const dataToSave = {
      ...data,
      lastUpdated: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    console.log('✅ Données sauvegardées localement');
    
    // Sauvegarde Firebase (asynchrone)
    await saveToFirebase(dataToSave);
    
  } catch (error) {
    console.error('❌ Erreur de sauvegarde:', error);
  }
};

// Charger les données (Firebase en priorité, puis local)
export const loadData = async () => {
  try {
    // Essayer de charger depuis Firebase d'abord
    const firebaseData = await loadFromFirebase();
    if (firebaseData) {
      // Synchroniser avec le stockage local
      localStorage.setItem(STORAGE_KEY, JSON.stringify(firebaseData));
      return firebaseData;
    }
  } catch (error) {
    console.error('❌ Erreur chargement Firebase, utilisation des données locales:', error);
  }
  
  // Fallback vers les données locales
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      console.log('✅ Données chargées localement');
      return data;
    }
  } catch (error) {
    console.error('❌ Erreur de chargement local:', error);
  }
  
  // Données par défaut si rien n'est trouvé
  return {
    name: "Mon Bébé",
    feedings: [],
    sleeps: [],
    diapers: [],
    lastUpdated: null
  };
};

// Effacer toutes les données
export const clearData = () => {
  localStorage.removeItem(STORAGE_KEY);
  console.log('✅ Données locales supprimées');
};

// Exporter les données (pour backup)
export const exportData = () => {
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  const dataStr = JSON.stringify(data, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(dataBlob);
  link.download = `baby-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
};

