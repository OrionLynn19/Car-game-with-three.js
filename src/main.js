import * as THREE from 'three'; 
import { Renderer } from './components/Renderer.js';
import { Camera } from './components/Camera.js';
import { player } from './components/Player.js'; 
import { DirectionalLight } from './components/DirectionalLight.js'; 
import { map, initializeMap } from './components/Map.js'; 
import  { animateVehicles }  from './animateVehicles.js'; 
import {animatePlayer} from './animatePlayer.js';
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


initializeGame(); 

function initializeGame() {
    initializeMap(); 
}


const renderer = Renderer();
renderer.setAnimationLoop(animation) ;

function animation() {
    animateVehicles () ; 
    animatePlayer(); 
    renderer.render(scene, camera ) ; 
}