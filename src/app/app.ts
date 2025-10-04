import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Head} from './components/blocks/head/head';
import {Blok1} from './components/blocks/blok1/blok1';
import {Blok2} from './components/blocks/blok2/blok2';
import {Bredetekst} from './components/blocks/bredetekst/bredetekst';
import {HttpClient} from '@angular/common/http';
import {Blok3} from './components/blocks/blok3/blok3';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Head, Blok1, Blok2, Blok3, Bredetekst],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lale-pano');
}
