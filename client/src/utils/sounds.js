const audioContext = typeof window !== 'undefined' ? new (window.AudioContext || window.webkitAudioContext)() : null;

function playTone(frequency, duration, type = 'sine', volume = 0.3) {
  if (!audioContext) return;
  
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = frequency;
  oscillator.type = type;
  
  gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
}

export const playMoveSound = () => {
  playTone(400, 0.1, 'sine', 0.2);
  setTimeout(() => playTone(600, 0.08, 'sine', 0.15), 50);
};

export const playCaptureSound = () => {
  playTone(300, 0.15, 'square', 0.25);
  setTimeout(() => playTone(200, 0.12, 'square', 0.2), 60);
};

export const playCheckSound = () => {
  playTone(800, 0.1, 'sine', 0.3);
  setTimeout(() => playTone(1000, 0.15, 'sine', 0.25), 100);
};

export const playGameOverSound = () => {
  playTone(523, 0.2, 'sine', 0.3);
  setTimeout(() => playTone(659, 0.2, 'sine', 0.3), 200);
  setTimeout(() => playTone(784, 0.3, 'sine', 0.3), 400);
};

export const playInvalidSound = () => {
  playTone(200, 0.15, 'sawtooth', 0.15);
};
