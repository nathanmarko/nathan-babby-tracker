import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  onSnapshot, 
  updateDoc,
  arrayUnion,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase';

// ID unique pour chaque famille/utilisateur
const getUserId = () => {
  let userId = localStorage.getItem('baby-tracker-user-id');
  if (!userId) {
    userId = 'user_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('baby-tracker-user-id', userId);
  }
  return userId;
};

// Sauvegarder toutes les données dans Firebase
export const saveToFirebase = async (babyData) => {
  try {
    const userId = getUserId();
    const userDocRef = doc(db, 'users', userId);
    
    await setDoc(userDocRef, {
      ...babyData,
      lastUpdated: serverTimestamp()
    }, { merge: true });
    
    console.log('✅ Données sauvegardées dans Firebase');
    return true;
  } catch (error) {
    console.error('❌ Erreur Firebase:', error);
    return false;
  }
};

// Charger les données depuis Firebase
export const loadFromFirebase = async () => {
  try {
    const userId = getUserId();
    const userDocRef = doc(db, 'users', userId);
    const docSnap = await getDoc(userDocRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      console.log('✅ Données chargées depuis Firebase');
      return data;
    } else {
      console.log('📝 Nouveau utilisateur - création du document');
      // Créer un document vide pour le nouvel utilisateur
      const defaultData = {
        name: "Mon Bébé",
        feedings: [],
        sleeps: [],
        diapers: [],
        lastUpdated: serverTimestamp()
      };
      await setDoc(userDocRef, defaultData);
      return defaultData;
    }
  } catch (error) {
    console.error('❌ Erreur chargement Firebase:', error);
    return null;
  }
};

// Écouter les changements en temps réel
export const subscribeToChanges = (callback) => {
  const userId = getUserId();
  const userDocRef = doc(db, 'users', userId);
  
  return onSnapshot(userDocRef, (doc) => {
    if (doc.exists()) {
      const data = doc.data();
      console.log('🔄 Mise à jour temps réel reçue');
      callback(data);
    }
  }, (error) => {
    console.error('❌ Erreur écoute temps réel:', error);
  });
};

// Ajouter un repas
export const addFeeding = async (feedingData) => {
  try {
    const userId = getUserId();
    const userDocRef = doc(db, 'users', userId);
    
    await updateDoc(userDocRef, {
      feedings: arrayUnion({
        ...feedingData,
        id: Date.now(),
        timestamp: serverTimestamp()
      }),
      lastUpdated: serverTimestamp()
    });
    
    console.log('✅ Repas ajouté à Firebase');
    return true;
  } catch (error) {
    console.error('❌ Erreur ajout repas:', error);
    return false;
  }
};

// Ajouter une session de sommeil
export const addSleep = async (sleepData) => {
  try {
    const userId = getUserId();
    const userDocRef = doc(db, 'users', userId);
    
    await updateDoc(userDocRef, {
      sleeps: arrayUnion({
        ...sleepData,
        id: Date.now(),
        timestamp: serverTimestamp()
      }),
      lastUpdated: serverTimestamp()
    });
    
    console.log('✅ Sommeil ajouté à Firebase');
    return true;
  } catch (error) {
    console.error('❌ Erreur ajout sommeil:', error);
    return false;
  }
};

// Ajouter un changement de couche
export const addDiaper = async (diaperData) => {
  try {
    const userId = getUserId();
    const userDocRef = doc(db, 'users', userId);
    
    await updateDoc(userDocRef, {
      diapers: arrayUnion({
        ...diaperData,
        id: Date.now(),
        timestamp: serverTimestamp()
      }),
      lastUpdated: serverTimestamp()
    });
    
    console.log('✅ Couche ajoutée à Firebase');
    return true;
  } catch (error) {
    console.error('❌ Erreur ajout couche:', error);
    return false;
  }
};

// Mettre à jour le nom du bébé
export const updateBabyName = async (name) => {
  try {
    const userId = getUserId();
    const userDocRef = doc(db, 'users', userId);
    
    await updateDoc(userDocRef, {
      name: name,
      lastUpdated: serverTimestamp()
    });
    
    console.log('✅ Nom du bébé mis à jour');
    return true;
  } catch (error) {
    console.error('❌ Erreur mise à jour nom:', error);
    return false;
  }
};

