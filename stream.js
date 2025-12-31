// stream.js - Backend API Integration

// Get the backend API URL from config
const API_URL = (typeof CONFIG !== 'undefined' && CONFIG.BACKEND_URL) 
    ? CONFIG.BACKEND_URL 
    : 'https://aisolver-1--zainshah11734.replit.app/api';

let streamAbortController = null;

async function streamAnswer(question, messageId, uploadedImage) {
    console.log('✅ streamAnswer called!');
    console.log('📍 Using API URL:', API_URL);
    
    if (question.toLowerCase().trim() === 'check api') {
        const result = '✅ Backend API Connected!';
        if (typeof updateMessage === 'function') {
            updateMessage(messageId, result);
        }
        if (typeof onStreamComplete === 'function') {
            onStreamComplete(messageId);
        }
        return result;
    }
    
    streamAbortController = new AbortController();
    
    if (typeof onStreamStart === 'function') {
        onStreamStart();
    }

    try {
        console.log('📤 Sending to backend:', question.substring(0, 30));
        console.log('📍 Full endpoint:', `${API_URL}/chat`);
        
        const response = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: question }),
            signal: streamAbortController.signal,
            mode: 'cors',
            credentials: 'omit'
        });

        console.log('📡 Response status:', response.status);
        console.log('📡 Response headers:', response.headers);
        
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        
        if (!data.success) {
            throw new Error(data.error || 'Unknown error from backend');
        }

        const fullText = data.message;
        console.log('📥 Answer received!');
        
        // Typing effect
        const words = fullText.split(' ');
        let displayText = '';
        
        for (let i = 0; i < words.length; i++) {
            displayText += (i > 0 ? ' ' : '') + words[i];
            
            if (typeof updateMessage === 'function') {
                updateMessage(messageId, displayText);
            }
            
            if (i % 3 === 0) {
                await new Promise(r => setTimeout(r, 30));
            }
        }
        
        streamAbortController = null;
        
        if (typeof onStreamComplete === 'function') {
            onStreamComplete(messageId);
        }
        
        return fullText;
        
    } catch (error) {
        console.error('❌ Stream error:', error);
        console.error('❌ Error message:', error.message);
        streamAbortController = null;
        
        if (typeof onStreamComplete === 'function') {
            onStreamComplete(messageId);
        }
        
        throw error;
    }
}

function stopStreaming() {
    if (streamAbortController) {
        streamAbortController.abort();
        streamAbortController = null;
    }
}

function isStreamingActive() {
    return streamAbortController !== null;
}

console.log('✅ stream.js loaded successfully!');
console.log('📍 Backend URL configured:', API_URL);
