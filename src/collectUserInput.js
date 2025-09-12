import * as THREE from 'three' ;
import { insertMove } from './components/Player.js'; 

document.getElementById("forward")
  ?.addEventListener("click", () => insertMove("forward")  ) ;

document.getElementById("backward")
  ?.addEventListener("click", () => insertMove("backward")  ) ;

document.getElementById("left")
  ?.addEventListener("click", () => insertMove("left")  ) ;

document.getElementById("right")
  ?.addEventListener("click", () => insertMove("right")  ) ;

// Add keyboard event listeners
document.addEventListener("keydown", (event) => {
  switch(event.key.toLowerCase()) {
    case 'w':
      insertMove("forward");
      break;
    case 's':
      insertMove("backward");
      break;
    case 'a':
      insertMove("left");
      break;
    case 'd':
      insertMove("right");
      break;
  }
});