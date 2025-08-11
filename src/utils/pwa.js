// src/utils/pwa.js

let deferredPrompt = null; // 🔧 Déclaration globale pour éviter l'erreur

// Enregistrement du Service Worker
export const registerSW = () => {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('✅ SW enregistré: ', registration.scope);
          
          // Vérifier les mises à jour
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // Nouvelle version disponible - utiliser une notification custom
                showUpdateNotification();
              }
            });
          });
        })
        .catch((error) => {
          console.log('❌ SW registration failed: ', error);
        });
    });
  }
};

// 🔧 Fonction pour afficher la notification de mise à jour
const showUpdateNotification = () => {
  // Créer une notification dans l'interface au lieu d'utiliser confirm
  const updateDiv = document.createElement('div');
  updateDiv.style.cssText = `
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: #2649B2;
    color: white;
    padding: 15px 20px;
    border-radius: 10px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    z-index: 9999;
    font-family: Arial, sans-serif;
    text-align: center;
  `;
  updateDiv.innerHTML = `
    <div>Nouvelle version disponible !</div>
    <button onclick="window.location.reload()" style="background: white; color: #2649B2; border: none; padding: 8px 15px; border-radius: 5px; margin-top: 10px; cursor: pointer;">
      Mettre à jour
    </button>
  `;
  document.body.appendChild(updateDiv);
  
  // Supprimer après 10 secondes
  setTimeout(() => {
    if (updateDiv.parentNode) {
      updateDiv.parentNode.removeChild(updateDiv);
    }
  }, 10000);
};

// Demander la permission pour les notifications
export const requestNotificationPermission = async () => {
  if ('Notification' in window) {
    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        console.log('✅ Notifications autorisées');
        return true;
      } else {
        console.log('🔕 Notifications refusées');
      }
    } catch (error) {
      console.log('❌ Erreur permission notifications:', error);
    }
  }
  return false;
};

// Prompt d'installation PWA
export const initInstallPrompt = () => {
  window.addEventListener('beforeinstallprompt', (e) => {
    // Empêcher le prompt automatique
    e.preventDefault();
    deferredPrompt = e; // 🔧 Maintenant deferredPrompt est défini
    
    // Afficher notre bouton d'installation
    showInstallButton();
  });
  
  // Détecter si l'app est installée
  window.addEventListener('appinstalled', () => {
    console.log('✅ App installée avec succès');
    hideInstallButton();
    deferredPrompt = null;
  });
};

// Afficher le bouton d'installation
const showInstallButton = () => {
  // Vérifier si le bouton existe déjà
  if (document.querySelector('.install-button')) {
    return;
  }
  
  // Créer un bouton d'installation dans l'interface
  const installButton = document.createElement('button');
  installButton.textContent = '📱 Installer l\'app';
  installButton.className = 'install-button';
  installButton.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 20px;
    background: linear-gradient(135deg, #2649B2, #4A74F3);
    color: white;
    border: none;
    border-radius: 25px;
    padding: 12px 20px;
    font-weight: 600;
    box-shadow: 0 4px 20px rgba(38, 73, 178, 0.3);
    z-index: 1000;
    cursor: pointer;
    font-family: Arial, sans-serif;
    animation: pulse 2s infinite;
  `;
  
  installButton.onclick = () => {
    if (deferredPrompt) {
      installButton.style.display = 'none';
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((result) => {
        if (result.outcome === 'accepted') {
          console.log('✅ Utilisateur a accepté l\'installation');
        } else {
          console.log('❌ Installation refusée');
          // Réafficher le bouton après 30 secondes
          setTimeout(() => {
            if (installButton.parentNode) {
              installButton.style.display = 'block';
            }
          }, 30000);
        }
        deferredPrompt = null;
      });
    }
  };
  
  // Ajouter à l'interface
  document.body.appendChild(installButton);
};

const hideInstallButton = () => {
  const button = document.querySelector('.install-button');
  if (button && button.parentNode) {
    button.parentNode.removeChild(button);
  }
};

// Notifications programmées
export const scheduleNotification = (title, body, delay = 5000) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    setTimeout(() => {
      const notification = new Notification(title, {
        body,
        icon: '/logo192.png',
        badge: '/logo192.png',
        vibrate: [200, 100, 200],
        tag: 'baby-tracker-notification',
        requireInteraction: false
      });
      
      // Fermer automatiquement après 5 secondes
      setTimeout(() => {
        notification.close();
      }, 5000);
      
    }, delay);
  }
};

// Fonction utilitaire pour les notifications de repas
export const notifyNextFeeding = (lastFeedingTime) => {
  if (lastFeedingTime) {
    const now = new Date();
    const lastFeeding = new Date(`${now.toDateString()} ${lastFeedingTime}`);
    const nextFeeding = new Date(lastFeeding.getTime() + 3 * 60 * 60 * 1000); // +3 heures
    const timeUntilNext = nextFeeding - now;
    
    if (timeUntilNext > 0 && timeUntilNext < 24 * 60 * 60 * 1000) { // Dans les 24h
      setTimeout(() => {
        scheduleNotification(
          '🍼 Heure du repas !',
          'Il est peut-être temps de donner à manger à bébé.',
          0
        );
      }, timeUntilNext);
    }
  }
};

