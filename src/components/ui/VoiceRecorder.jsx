import { useState, useRef } from "react";

export default function VoiceRecorder() {
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorderRef.current = new MediaRecorder(stream);
    mediaRecorderRef.current.ondataavailable = (e) => {
      audioChunksRef.current.push(e.data);
    };
    mediaRecorderRef.current.onstop = () => {
      const blob = new Blob(audioChunksRef.current, { type: "audio/mp3" });
      const url = URL.createObjectURL(blob);
      setAudioURL(url);
      audioChunksRef.current = [];
    };
    mediaRecorderRef.current.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setRecording(false);
  };

  return (
    <div className="bg-[#1a1a1a] text-white p-4 rounded-xl shadow-lg mt-6">
      <h2 className="text-lg font-semibold mb-2">🎙 Voice Upload</h2>
      <div className="flex items-center gap-4">
        <button
          onClick={recording ? stopRecording : startRecording}
          className={`px-4 py-2 rounded-full ${
            recording ? "bg-red-600" : "bg-green-600"
          }`}
        >
          {recording ? "Stop" : "Start Recording"}
        </button>
        {audioURL && (
          <audio controls src={audioURL} className="ml-4" />
        )}
      </div>
    </div>
  );
}