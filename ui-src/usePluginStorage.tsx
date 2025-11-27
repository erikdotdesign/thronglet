import { useEffect } from "react";
import { State, Action, Thronglet } from "./reducer";

const STORAGE_KEY = "cache";

const usePluginStorage = (
  state: State,
  dispatch: (action: Action) => void
) => {
  // Load on mount
  useEffect(() => {
    parent.postMessage({ pluginMessage: { type: "load-storage", key: "cache" } }, "*");
    const handleMessage = (event: MessageEvent) => {
      const msg = event.data.pluginMessage;
      if (msg?.type === "storage-loaded" && msg.key === STORAGE_KEY && msg.value) {
        try {
          const parsed = JSON.parse(msg.value);

          const raw = parsed.thronglet ?? {};

          const thronglet: Thronglet = {
            birth: raw.birth ?? Date.now(),
            death: raw.death ?? null,
          };

          dispatch({
            type: "HYDRATE_STATE",
            state: { thronglet }
          });
        } catch (e) {
          console.error("Failed to parse plugin storage", e);
        }
      }
    };
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  useEffect(() => {
    parent.postMessage({
      pluginMessage: {
        type: "save-storage",
        key: STORAGE_KEY,
        value: JSON.stringify({
          thronglet: state.thronglet
        }),
      },
    }, "*");
  }, [state.thronglet]);
};

export default usePluginStorage;