import { Component } from '@angular/core';
import { Hero } from '../hero';
import { UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-heros',
  imports: [UpperCasePipe,FormsModule],
  templateUrl: './heros.html',
  styleUrl: './heros.css',
})
export class Heros {
  hero :Hero = {id:1,name:"Windstorm"};
}
