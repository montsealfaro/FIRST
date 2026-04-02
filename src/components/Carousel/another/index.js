import React, { useEffect, useRef, useState } from 'react'
import imagenes from '../../../assets/imagenes'
import animaciones from '../../Animaciones/animaciones'
import Matcha from '../../Animaciones/matcha'
import './another.css'


export const Another = () => {

  return(
    <div id="carouselExampleRide" class="carousel slide" data-bs-ride="true">
  <div class="carousel-inner w-auto">
    <div class="carousel-item c-sprite active text">
      <div class="sprite"></div>
      <div class="sprite2"></div>
    </div>
    <div class="carousel-item c-sprite2">
      <div class="sprite3"></div>
    </div>
    <div class="carousel-item">
      <Matcha/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleRide" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleRide" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
  )
  
}