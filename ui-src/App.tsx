import { useRef } from "react";
import { IRefPhaserGame, PhaserGame } from "./PhaserGame";

const App = () => {
  //  References to the PhaserGame component (game and scene are exposed)
  const phaserRef = useRef<IRefPhaserGame | null>(null);

  return (
    <div className="c-app">
      <PhaserGame ref={phaserRef} />
    </div>
  );
}

export default App;