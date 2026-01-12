import { Component, signal } from '@angular/core';
import { Heros } from "./heros/heros";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [Heros]
})
export class AppComponent {
  title = 'Tour of Heros';
}
