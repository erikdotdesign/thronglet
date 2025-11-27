import * as Phaser from "phaser";
import reducer from "./reducer";
import { useRef, useState, useReducer } from "react";
import { IRefPhaserGame, PhaserGame } from "./PhaserGame";
import { EventBus } from "./game/EventBus";

const App = () => {
  const [gameReady, setGameReady] = useState(false);
  const [state, dispatch] = useReducer(reducer, {
    thronglet: {
      birth: null,
      death: null
    }
  });
  //  References to the PhaserGame component (game and scene are exposed)
  const phaserRef = useRef<IRefPhaserGame | null>(null);

  const onCurrentActiveScene = (scene: Phaser.Scene) => {
    if (scene.scene.key === "Game") {
      EventBus.emit("hydrate-state", state);
    }
  };

  return (
    <div className="c-app">
      <PhaserGame ref={phaserRef} currentActiveScene={onCurrentActiveScene} />
    </div>
  );
}

export default App;