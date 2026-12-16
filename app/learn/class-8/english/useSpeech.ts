import { useEffect, useState, useRef } from "react";
export type SpeechControls = ReturnType<typeof useSpeech>;
function chooseEnglishVoice(voices: SpeechSynthesisVoice[]) {
  const english = voices.filter((voice) => voice.lang.toLowerCase().startsWith("en"));
  const british = (voice: SpeechSynthesisVoice) => voice.lang.toLowerCase() === "en-gb";
  const local = english.filter((voice) => voice.localService);
  return local.find(british) ?? local[0] ?? english.find(british) ?? english[0];
}
export function useSpeech() {
  const [rate, setRate] = useState(1),
    [playing, setPlaying] = useState(false),
    [available, setAvailable] = useState(false),
    [audioError, setAudioError] = useState("");
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  function cancelSpeech() {
    if (!utterance.current) return;
    utterance.current.onend = null;
    utterance.current.onerror = null;
    utterance.current = null;
    window.speechSynthesis.cancel();
  }
  useEffect(() => {
    setAvailable("speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
    return cancelSpeech;
  }, []);
  function play(text: string) {
    if (!available) return;
    const synthesizer = window.speechSynthesis;
    cancelSpeech();
    setAudioError("");
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-GB";
    speech.rate = rate;
    const voice = chooseEnglishVoice(synthesizer.getVoices());
    if (voice) {
      speech.voice = voice;
      speech.lang = voice.lang;
    }
    utterance.current = speech;
    setPlaying(true);
    speech.onend = () => setPlaying(false);
    speech.onerror = () => {
      setPlaying(false);
      setAudioError(
        "Audio could not play. Check your device's English speech voice and try again.",
      );
    };
    synthesizer.speak(speech);
  }
  function stop() {
    cancelSpeech();
    setPlaying(false);
  }
  return { available, playing, play, stop, rate, setRate, audioError };
}
