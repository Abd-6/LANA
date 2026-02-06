import { Howl } from 'howler';

// Using free sound assets URLs (placeholders that work or generic sounds)
// In a real app, these would be local assets
const sounds = {
  heartbeat: new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/212/212-preview.mp3'],
    loop: true,
    volume: 0.5,
  }),
  scanComplete: new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3'], // sci-fi success
    volume: 0.8,
  }),
  jump: new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'], // arcade jump
    volume: 0.4,
  }),
  hit: new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3'], // arcade retro fail
    volume: 0.5,
  }),
  win: new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3'], // success
    volume: 0.7,
  }),
  bgm: new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/123/123-preview.mp3'], // ambient drone
    loop: true,
    volume: 0.3,
  })
};

export const playSound = (name: keyof typeof sounds) => {
  if (sounds[name].state() === 'loaded') {
    sounds[name].play();
  } else {
    // If not loaded yet, try to load and play
    sounds[name].load();
    sounds[name].play();
  }
};

export const stopSound = (name: keyof typeof sounds) => {
  sounds[name].stop();
};

export const setRate = (name: keyof typeof sounds, rate: number) => {
  sounds[name].rate(rate);
};
