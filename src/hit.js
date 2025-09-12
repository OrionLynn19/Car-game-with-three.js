import * as THREE from 'three';
import { metadata as rows } from './components/Map.js';
import {player , position} from './components/Player.js';

const resultDom = document.getElementById("result-container");
const finalScoreDom = document.getElementById("finalScore"); 

// Add game state
let gameOver = false;

export function hitTest() {
    if (gameOver) return; // Don't check hits if game is over
    
    const row = rows[position.currentRow-1];
    if (!row) return ; 

    if (row.type === "car" || row.type === "Truck") {
        const playerContainer = new THREE.Box3(); 
        playerContainer.setFromObject(player);

        row.vehicles.forEach(({ref})  => {
            if (!ref) throw Error ("Vehicle reference not found");

            const vehicleContainer = new THREE.Box3(); 
            vehicleContainer.setFromObject(ref);

            if (playerContainer.intersectsBox(vehicleContainer)) {
                setGameOver();
            }
        });
    }
}

function setGameOver() {
    gameOver = true;
    if(!resultDom || !finalScoreDom) return ; 
    resultDom.style.visibility = "visible";
    finalScoreDom.innerText = position.currentRow.toString(); 
}

export function resetGame() {
    gameOver = false;
}

export function isGameOver() {
    return gameOver;
}