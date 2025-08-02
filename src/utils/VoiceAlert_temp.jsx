// src/utils/VoiceAlert.jsx

export const speak = (message, lang = "en-US", voiceGender = "female") => {
  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = lang;

  // Set voice based on gender
  const voices = window.speechSynthesis.getVoices();
  const filteredVoices = voices.filter(voice =>
    lang === "hi-IN"
      ? voice.lang.includes("hi")
      : voice.lang.includes("en")
  );

  const selectedVoice = filteredVoices.find(v =>
    voiceGender === "male" ? v.name.toLowerCase().includes("male") : v.name.toLowerCase().includes("female")
  ) || filteredVoices[0];

  utterance.voice = selectedVoice;
  window.speechSynthesis.speak(utterance);
};