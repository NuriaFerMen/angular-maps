import { Component } from '@angular/core';
import { CounterAloneComponent } from '../../components/counter-alone/counter-alone.component';
import { SideMenuComponent } from "../../components/side-menu/side-menu.component";

@Component({
  standalone: true,  // Puedan sobrevivir por si mismos sin definirlos en un módulo
  imports: [CounterAloneComponent, SideMenuComponent], // Para poder utilizar los ngIf, o ngFor en el html, siendo standalone
  templateUrl: './alone-page.component.html',
  styleUrl: './alone-page.component.css'
})
export class AlonePageComponent {

}
