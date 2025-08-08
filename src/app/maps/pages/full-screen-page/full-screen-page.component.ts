import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

import { Map } from 'mapbox-gl';

//(mapboxgl as any).accessToken = 'pk.eyJ1Ijoia2xlcml0aCIsImEiOiJja3hramV20WIwbjEwMzFwYzJlZWl6N2g5In0.iKXPpYvo7UPRiiZ-x_lCrw';

@Component({
  standalone: false,
  templateUrl: './full-screen-page.component.html',
  styleUrl: './full-screen-page.component.css'
})
export class FullScreenPageComponent implements AfterViewInit{

  // Permite tomar una referencia a un elemento html #map
  @ViewChild('map') divMap?: ElementRef;

  ngAfterViewInit(): void {

    if ( !this.divMap ) throw 'El elemento HTML no fue encontrado';

    const map = new Map({
      accessToken: 'pk.eyJ1Ijoia2xlcml0aCIsImEiOiJja3hramV20WIwbjEwMzFwYzJlZWl6N2g5In0.iKXPpYvo7UPRiiZ-x_lCrw',
      container: this.divMap.nativeElement,  // container ID
      style: 'mapbox://styles/mapbox/streets-v12',  // style URL
      center: [-74.5, 40],  // starting position [lng, lat]
      zoom: 9,  // startin zoom
    });

  }

}
