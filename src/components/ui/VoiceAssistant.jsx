// src/components/VoiceAssistant.jsx
import { useEffect } from "react";

export default function VoiceAssistant({ message }) {
  useEffect(() => {
    const speak = new SpeechSynthesisUtterance(message);
    speak.lang = "en-US";
    speak.rate = 1;
    speak.pitch = 1;
    window.speechSynthesis.speak(speak);
  }, [message]);

  return (
    <div className="mt-4 text-green-400 font-semibold">
      🔊 Vision AI says: "{message}"
    </div>
  );
}