// Adsterra Ads Configuration
// Two static banner placements - clean, non-intrusive ad layout
// No sticky behavior, no redirects, no popups

const ADSTERRA_SCRIPT = 'https://pl28351647.effectivegatecpm.com/27b82b35aec64441d1670f607d3ba303/invoke.js';
const ADSTERRA_CONTAINER = 'container-27b82b35aec64441d1670f607d3ba303';

let adScriptLoaded = false;

// Function to load Adsterra script once
function loadAdsterraScript() {
    if (adScriptLoaded) return;
    adScriptLoaded = true;
    
    const script = document.createElement('script');
    script.async = true;
    script.dataset.cfasync = 'false';
    script.src = ADSTERRA_SCRIPT;
    document.head.appendChild(script);
    
    console.log('✅ Adsterra script loaded');
}

// Initialize ads when DOM is ready
function initializeAds() {
    // Check if containers exist
    const topAdContainer = document.getElementById('top-ad-banner');
    const bottomAdContainer = document.getElementById('bottom-ad-banner');
    
    if (topAdContainer || bottomAdContainer) {
        // Load the Adsterra script to render ads
        loadAdsterraScript();
        console.log('✅ Adsterra ads initialized - 2 banners ready');
        console.log('📍 Top banner: Below header, above chat');
        console.log('📍 Bottom banner: Below chat, above input');
        console.log('🎯 Clean, non-sticky, desktop-friendly layout');
    }
}

// Initialize on DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAds);
} else {
    // DOM already loaded
    initializeAds();
}

console.log('✅ Adsterra ads system initialized');
console.log('📊 Configuration: 2 static banners, no sticky/redirect');
