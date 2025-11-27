import * as Phaser from "phaser";
import reducer from "./reducer";
import { useRef, useState, useReducer } from "react";
import { IRefPhaserGame, PhaserGame } from "./PhaserGame";
import { EventBus } from "./game/EventBus";

const App = () => {
  const [state, dispatch] = useReducer(reducer, {
    thronglet: {
      birth: null,
      death: null
    }
  });
  //  References to the PhaserGame component (game and scene are exposed)
  const phaserRef = useRef<IRefPhaserGame | null>(null);

  return (
    <div className="c-app">
      <PhaserGame ref={phaserRef} />
    </div>
  );
}

export default App;