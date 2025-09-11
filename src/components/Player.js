import * as THREE from 'three'; 

export const player = Player(); 

function Player() {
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
    return body ;
}
export const position = {
    currentRow : 0 ,
    currentTile : 0  
};

export const storeQueue = [];

export function insertMove(direction) {
    storeQueue.push(direction); 
}

export function queueMove() {
    const direction = storeQueue.shift(); 

    if(direction === "forward") position.currentRow  += 1 ; 
    if (direction === "backward") position.currentRow -= 1 ; 
    if ( direction === "left") position.currentTile -= 1 ; 
    if ( direction === "right") position.currentTile += 1 ;
}  