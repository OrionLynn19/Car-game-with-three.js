import * as THREE from 'three';
import { minTileIndex, maxTileIndex} from '../constant.js';

export function generateRows(amount) {
    const rows = [];
    for ( let i = 0 ; i < amount ; i++ ) {
        const rowData = generateRow() 
        rows.push(rowData) ; 
    }
    return rows  ;
}

function generateRow() {
    const type = randomElement(['forest', 'car', 'Truck']) ;
    if (type ==="car") return generateCarLaneMetadata(); 
    if (type === "Truck") return generateTruckLaneMetadata();
    return generateForestMetadata() ;
}

function randomElement(array) {
    return array[Math.floor(Math.random() * array.length)] ;
}

function generateForestMetadata() {
    const occupiedTiles = new Set() ; 
    const trees = Array.from({length : 4}, () => {
        let tileIndex ;
        do {
            tileIndex = THREE.MathUtils.randInt(minTileIndex, maxTileIndex);
        } while (occupiedTiles.has(tileIndex));

        const height = randomElement([20, 30, 40, 50, 60]) ;

        return { tileIndex, height} ;
    });
    return { type : 'forest', trees } ;

}

function generateCarLaneMetadata() {
    const direction = randomElement([true, false]);
    const speed = randomElement([125, 148 , 197 , 188, 156]);

    const occupiedTiles = new Set() ;
    const vehicles = Array.from ({length : 3}, () => {
        let initialTileIndex ;
        do {
            initialTileIndex = THREE.MathUtils.randInt (minTileIndex, maxTileIndex);
        } while ( occupiedTiles.has(initialTileIndex));
        occupiedTiles.add(initialTileIndex - 1 )  ;
        occupiedTiles.add(initialTileIndex) ;
        occupiedTiles.add(initialTileIndex + 1) ;

        const color = randomElement(["red", "blue", "green", "yellow", "purple", "pink", "orange"]) ;

        return  { initialTileIndex, color} ;


});
    return { type : 'car', direction, speed, vehicles } ;
}

function generateTruckLaneMetadata() {
    const direction = randomElement([true, false]);
    const speed = randomElement([125, 148 , 197 , 188, 156]);

    const occupiedTiles = new Set() ;
    const vehicles = Array.from ({length : 2}, () => {
        let initialTileIndex ;
        do {
            initialTileIndex = THREE.MathUtils.randInt (minTileIndex, maxTileIndex);
        } while ( occupiedTiles.has(initialTileIndex));
        occupiedTiles.add(initialTileIndex - 2 )  ;
        occupiedTiles.add(initialTileIndex - 1 )  ;
        occupiedTiles.add(initialTileIndex) ;
        occupiedTiles.add(initialTileIndex + 1) ;
        occupiedTiles.add(initialTileIndex + 2) ;

        const color = randomElement(["red", "blue", "green", "yellow", "purple", "pink", "orange"]) ;

        return  { initialTileIndex, color} ;


});
    return { type : 'Truck', direction, speed, vehicles } ;
}