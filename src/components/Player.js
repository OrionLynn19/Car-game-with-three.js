import * as THREE from 'three'; 
import { endsUpInValidPosition } from '../utilities/endsUpInValidPosition';
import { metadata as rows, addRows } from './Map.js';

export const player = Player(); 

function Player() {
    const player = new THREE.Group(); 
    const body = new THREE.Mesh(
        new THREE.BoxGeometry(15,15,20),
        new THREE.MeshLambertMaterial({
            color : "white", 
            flatShading : true,
        })
    )
  
    body.position.z = 10 ; 
    body.castShadow = true;
    body.receiveShadow = true; 
    player.add(body);

    const cap = new THREE.Mesh(
        new THREE.BoxGeometry(2,4,2),
        new THREE.MeshLambertMaterial({color: "red", flatShading : true})
    );
    
    cap.position.z = 22 ;
    cap.castShadow = true; 
    cap.receiveShadow = true; 
    player.add(cap);

    const playerContainer = new THREE.Group();
    playerContainer.add(player);
    return playerContainer ; 
}

export const position = {
    currentRow : 0 ,
    currentTile : 0  
};

export const storeQueue = [];

export function initializePlayer() {
    player.position.x = 0;
    player.position.y = 0 ;
    player.children[0].position.z = 0 ; 

    position.currentRow = 0 ; 
    position.currentTile = 0 ;

    storeQueue.length = 0 ;
}


export function insertMove(direction) {
    const canMove = endsUpInValidPosition(
        { 
            rowIndex : position.currentRow,
            tileIndex : position.currentTile, 
        }, 
        [...storeQueue, direction]
    );
    if (!canMove) return; 
    storeQueue.push(direction); 
}

export function queueMove() {
    const direction = storeQueue.shift(); 

    if(direction === "forward") position.currentRow  += 1 ; 
    if (direction === "backward") position.currentRow -= 1 ; 
    if ( direction === "left") position.currentTile -= 1 ; 
    if ( direction === "right") position.currentTile += 1 ;

    if (position.currentRow > rows.length - 5) addRows();

    const score = document.getElementById("points");
    if (score) score.innerText = position.currentRow.toString() ; 
}  