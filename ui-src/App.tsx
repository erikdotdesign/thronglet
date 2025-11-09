import * as Phaser from "phaser";
import reducer from "./reducer";
import { useRef, useState, useReducer } from "react";
import { IRefPhaserGame, PhaserGame } from "./PhaserGame";

const App = () => {
  const [state, dispatch] = useReducer(reducer, {
    thronglet: {
      x: 296,
      y: 296,
      mood: 80,
      energy: 100,
      attention: 50,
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