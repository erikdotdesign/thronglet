import * as Phaser from "phaser";
import reducer from "./reducer";
import { useRef, useState, useReducer } from "react";
import { IRefPhaserGame, PhaserGame } from "./PhaserGame";

const App = () => {
  const [state, dispatch] = useReducer(reducer, {
    thronglet: {
      x: 704,
      y: 704,
      happiness: 100,
      hunger: 100,
      cleanliness: 100,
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