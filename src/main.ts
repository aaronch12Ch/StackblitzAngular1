import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import {primerComponente} from './components/primerComponente.component'
@Component({
  selector: 'app-root',
  standalone:true,
  imports:[primerComponente],
  template:`<h1>Pantalla principal</h1>
  <app-hijo><app-hijo/>`
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
