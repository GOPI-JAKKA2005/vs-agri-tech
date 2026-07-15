import { useEffect, useState } from "react";
import { FiDownload } from "react-icons/fi";

export default function InstallButton({ compact = false }) {
  const [prompt, setPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const handlePrompt = (event) => {
      event.preventDefault();
      setPrompt(event);
    };

    const handleInstalled = () => {
      setInstalled(true);
      setPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handlePrompt);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handlePrompt);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!prompt) return;
    prompt.prompt();
    await prompt.userChoice;
    setPrompt(null);
  };

  return (
    <button
      type="button"
      onClick={handleInstall}
      disabled={!prompt || installed}
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-agri-green/20 bg-white px-3 py-2 text-sm font-bold text-agri-green shadow-sm transition hover:bg-agri-green hover:text-white disabled:cursor-not-allowed disabled:opacity-60 ${
        compact ? "h-10 w-10 px-0" : ""
      }`}
      title="Install VS AGRI TECH"
    >
      <FiDownload aria-hidden="true" />
      {compact ? <span className="sr-only">Install App</span> : <span>Install App</span>}
    </button>
  );
}
