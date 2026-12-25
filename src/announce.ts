/** Made on the first use and kept, because browsers allow only a few of them. */
let audio: AudioContext | undefined;

/**
 * Plays a ding and reads the text aloud. Phones block sound until the first call
 * comes from a tap, which is why the pickup screen has a button for it. The locale,
 * such as 'ms-MY', picks the voice.
 */
export function announce(text: string, locale: string) {
  audio ??= new AudioContext();
  audio.resume(); // Phones pause it when the screen is locked.
  playDing(audio);

  // Some browsers inside other apps have no voice. They still play the ding.
  if ('speechSynthesis' in window) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = locale;
    window.speechSynthesis.speak(speech);
  }
}

/** Stops the voice at once, including anything still waiting to be read. */
export function stopAnnouncing() {
  window.speechSynthesis?.cancel();
}

/** One high note that fades away, like a bell on a counter. */
function playDing(audio: AudioContext) {
  const note = audio.createOscillator();
  const volume = audio.createGain();
  const end = audio.currentTime + 0.9;
  note.frequency.value = 1319;
  volume.gain.setValueAtTime(0.25, audio.currentTime);
  volume.gain.exponentialRampToValueAtTime(0.001, end);
  note.connect(volume).connect(audio.destination);
  note.start();
  note.stop(end);
}
