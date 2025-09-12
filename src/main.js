import * as THREE from 'three'; 
import { Renderer } from './components/Renderer.js';
import { Camera } from './components/Camera.js';
import { player, initializePlayer } from './components/Player.js'; 
import { DirectionalLight } from './components/DirectionalLight.js'; 
import { map, initializeMap } from './components/Map.js'; 
import  { animateVehicles }  from './animateVehicles.js'; 
import {animatePlayer} from './animatePlayer.js';
import { hitTest, resetGame, isGameOver } from './hit.js';
import  './collectUserInput.js';
import "./style.css";

const scene = new THREE.Scene();
scene.add(player);
scene.add(map); 

const camera = Camera();
player.add(camera); 

const ambientLight = new THREE.AmbientLight();
scene.add(ambientLight);

const dirLight = DirectionalLight(); 
dirLight.target = player  ; 
player.add(dirLight);

const scoreDom = document.getElementById("points");
const resultDom = document.getElementById("result-container");

initializeGame(); 

document.querySelector("#restart")?.addEventListener("click", initializeGame);

function initializeGame() {
    initializePlayer(); 
    initializeMap(); 
    resetGame(); // Add this line
    if(scoreDom) scoreDom.innerText = "0" ;
    if(resultDom) resultDom.style.visibility = "hidden" ;
}

const renderer = Renderer();
renderer.setAnimationLoop(animation) ;

function animation() { 
    if (!isGameOver()) {
        animateVehicles(); 
        animatePlayer(); 
        hitTest(); 
    }
    renderer.render(scene, camera); 
}