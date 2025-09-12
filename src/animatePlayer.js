import * as THREE from "three" ; 
import { storeQueue, queueMove , player , position  } from "./components/Player.js";
import { tileSize } from "./constant.js";
import { isGameOver } from './hit.js';

const moveClock = new THREE.Clock();

export function animatePlayer() {
    if (isGameOver()) return; // Stop animation if game is over

    if(!storeQueue.length) return ; 

    if(!moveClock.running) moveClock.start() ;

    const stepTime = 0.2  
    const progress = Math.min(1, moveClock.getElapsedTime()/stepTime); 

    setPosition(progress) ;
    setRotation(progress); 

    if (progress >= 1) {
        queueMove();
        moveClock.stop() ; 
    }

    function setPosition(progress) {
        const startX = position.currentTile * tileSize ; 
        const startY = position.currentRow * tileSize ;
        let endX = startX ;
        let endY = startY ;

        if(storeQueue[0] === "forward") endY += tileSize ;
        if(storeQueue[0] === "backward") endY -= tileSize ;
        if(storeQueue[0] === "left") endX -= tileSize ;
        if(storeQueue[0] === "right") endX += tileSize ;

        player.position.x = THREE.MathUtils.lerp(startX, endX, progress) ;
        player.position.y = THREE.MathUtils.lerp(startY, endY, progress) ;
        player.children[0].position.z = Math.sin(progress * Math.PI)  * 8 ; 
    }
    function setRotation (progress) {
        let endRotation = 0 ; 
        if(storeQueue[0] === "left") endRotation = Math.PI / 2 ;
        if(storeQueue[0] === "right") endRotation = - Math.PI / 2 ;
        if(storeQueue[0] === "backward") endRotation = Math.PI ;
        if(storeQueue[0] === "forward") endRotation = 0 ;

        player.children[0].rotation.z = THREE.MathUtils.lerp (
            player.children[0].rotation.z, 
            endRotation,
            progress
        );
    }
}