import { Boot } from "./scenes/Boot";
import { GameOver } from "./scenes/GameOver";
import { Game as MainGame } from "./scenes/Game";
import { MainMenu } from "./scenes/MainMenu";
import { AUTO, Game } from 'phaser';
import { Preloader } from "./scenes/Preloader";
import Thronglet from "./scenes/Thrognlet";

//  Find out more information about the Game Config at:
//  https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 592,
  height: 592,
  backgroundColor: "#111",
  physics: { default: "arcade" },
  parent: 'game-container',
  scene: [
    // Boot,
    // Preloader,
    // MainMenu,
    // MainGame,
    // GameOver,
    Thronglet
  ]
};

const StartGame = (parent: string) => {
  return new Game({ ...config, parent });
}

export default StartGame;