import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projectRollDieApp');

  imagelist = [
    "dice1.png",
    "dice2.png",
    "dice3.png",
    "dice4.png",
    "dice5.png",
    "dice6.png",
  ]

  curuntvalue = 0;


  roll() {

    let temp = Math.random() * 6

    let roundValue = Math.floor(temp)
    console.log(roundValue)
    this.curuntvalue = roundValue;
  }
}
