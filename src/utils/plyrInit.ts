import Plyr from 'plyr';

// Global Plyr configuration
const defaultOptions: Plyr.Options = {
  controls: [
    'play-large',
    'play',
    'progress',
    'current-time',
    'duration',
    'mute',
    'volume',
    'settings',
    'fullscreen'
  ],
  settings: ['quality', 'speed'],
  speed: { selected: 1, options: [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2] },
  quality: {
    default: 720,
    options: [1080, 720, 480, 360]
  },
  keyboard: { focused: true, global: true },
  tooltips: { controls: true, seek: true },
  captions: { active: false, language: 'auto', update: false },
  fullscreen: { enabled: true, fallback: true, iosNative: false },
  ratio: '16:9', // Default aspect ratio
  storage: { enabled: true, key: 'plyr' },
  seekTime: 10, // Seek by 10 seconds when using keyboard
  displayDuration: true, // Always show duration
  invertTime: false, // Show elapsed time instead of remaining time
  toggleInvert: true // Allow clicking on time to toggle between elapsed/remaining
};

// Initialize Plyr on all video and audio elements
export const initializePlyr = (selector?: string) => {
  const elements = selector 
    ? document.querySelectorAll(selector) 
    : document.querySelectorAll('video, audio');
  
  const players: Plyr[] = [];
  
  elements.forEach((element) => {
    if (element instanceof HTMLVideoElement || element instanceof HTMLAudioElement) {
      // Skip elements with data-plyr="false"
      if (element.getAttribute('data-plyr') === 'false') {
        return;
      }
      
      // Check if Plyr is already initialized on this element
      if (!(element as any).plyr) {
        // Add controls attribute if not present (required for Plyr)
        if (!element.hasAttribute('controls')) {
          element.setAttribute('controls', '');
        }
        
        const player = new Plyr(element, defaultOptions);
        players.push(player);
      }
    }
  });
  
  return players;
};

// Auto-initialize Plyr when DOM is ready
export const autoInitializePlyr = () => {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initializePlyr());
  } else {
    initializePlyr();
  }
  
  // Set up MutationObserver to handle dynamically added content
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const element = node as Element;
          // Check if the added node is a video/audio element
          if (element.tagName === 'VIDEO' || element.tagName === 'AUDIO') {
            // Skip if data-plyr="false"
            if (element.getAttribute('data-plyr') !== 'false') {
              initializePlyr();
            }
          }
          // Check if the added node contains video/audio elements
          else if (element.querySelectorAll) {
            const mediaElements = element.querySelectorAll('video:not([data-plyr="false"]), audio:not([data-plyr="false"])');
            if (mediaElements.length > 0) {
              initializePlyr();
            }
          }
        }
      });
    });
  });
  
  // Start observing
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
};

// Initialize Plyr on new elements (useful for dynamic content)
export const initializePlyrOnNewElements = (container: Element) => {
  const elements = container.querySelectorAll('video, audio');
  const players: Plyr[] = [];
  
  elements.forEach((element) => {
    if (element instanceof HTMLVideoElement || element instanceof HTMLAudioElement) {
      // Check if Plyr is already initialized on this element
      if (!(element as any).plyr) {
        const player = new Plyr(element, defaultOptions);
        players.push(player);
      }
    }
  });
  
  return players;
};


// Manual initialization for specific elements (useful for components)
export const initializePlyrOnElement = (element: HTMLVideoElement | HTMLAudioElement) => {
  if (!(element as any).plyr) {
    // Add controls attribute if not present (required for Plyr)
    if (!element.hasAttribute('controls')) {
      element.setAttribute('controls', '');
    }
    
    return new Plyr(element, defaultOptions);
  }
  return (element as any).plyr;
};

// Destroy all Plyr instances
export const destroyAllPlyr = () => {
  const players = document.querySelectorAll('.plyr');
  players.forEach((player) => {
    if ((player as any).plyr) {
      (player as any).plyr.destroy();
    }
  });
};

export default {
  initializePlyr,
  autoInitializePlyr,
  initializePlyrOnNewElements,
  initializePlyrOnElement,
  destroyAllPlyr,
  defaultOptions
};
