import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';
import { LngLat, Map } from 'mapbox-gl';

@Component({
  standalone: false,
  templateUrl: './zoom-range-page.component.html',
  styleUrl: './zoom-range-page.component.css'
})
export class ZoomRangePageComponent implements AfterViewInit, OnDestroy {

  // Permite tomar una referencia a un elemento html #map
  @ViewChild('map') divMap?: ElementRef;

  public zoom: number = 10;
  public map?: Map;
  public currentLngLat: LngLat = new LngLat(-74.10380784179445, 4.651165392795477);


  ngAfterViewInit(): void {

    if ( !this.divMap ) throw 'El elemento HTML no fue encontrado';

    this.map = new Map({
      //accessToken: 'pk.eyJ1Ijoia2xlcml0aCIsImEiOiJja3hramV20WIwbjEwMzFwYzJlZWl6N2g5In0.iKXPpYvo7UPRiiZ-x_lCrw',
      container: this.divMap.nativeElement,  // container ID
      style: 'mapbox://styles/mapbox/streets-v12',  // style URL
      center: [-74.5, 40],  // starting position [lng, lat]
      zoom: this.zoom,  // startin zoom
    });

    this.mapListeners();

  }

    ngOnDestroy(): void {
      this.map?.remove();
    }

  mapListeners(){
    if (!this.map) throw 'Mapa no inicializado';

    this.map.on('zoom', (ev)=> {
      this.zoom = this.map!.getZoom();
    });

    this.map.on('zoomend', (ev)=>{
      if (this.map!.getZoom() < 18) return;

      this.map!.zoomTo(18);
    });

     this.map.on('move', () => {
      this.currentLngLat = this.map!.getCenter();
    });
  }



  zoomIn(){
    this.map?.zoomIn();
  }

  zoomOut(){
    this.map?.zoomOut();
  }

  zoomChanged(value: string){
    this.zoom = Number(value);
    this.map?.zoomTo(this.zoom);
  }
}

function ViewChild(arg0: string): (target: ZoomRangePageComponent, propertyKey: "divMap") => void {
  throw new Error('Function not implemented.');
}

