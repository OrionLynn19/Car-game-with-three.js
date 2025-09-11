import { calculateFinalPosition } from "./calculateFinalPosition.js";
import { minTileIndex, maxTileIndex } from "../constant.js"; 
import { metadata as rows } from "../components/Map.js"; 

export function endsUpInValidPosition(currentPosition, moves) {
    const finalPosition = calculateFinalPosition(currentPosition, moves);

    if ( 
        finalPosition.rowIndex ===-1 || 
        finalPosition.rowIndex === rows.length || 
        finalPosition.tileIndex === maxTileIndex + 1 
    ) {
        return false ; 
    }

    const finalRow = rows[finalPosition.rowIndex - 1 ];

    if ( 
        finalRow && finalRow.type === "forest" && 
        finalRow.trees.some(
            (tree) => tree.tileIndex === finalPosition.tileIndex 
        )
    ) {
        return false ;
    }

    return true;
}