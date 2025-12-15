import { Component, signal } from '@angular/core';
import { email } from '@angular/forms/signals';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

info= "Student Details"

person={
  name:'Sreenandhana M S',
  email:'sreenandhanams78@gmail.com',
  contactno:'89522641230',
  college:'Amal Jyothi Collge of Engineering'

}
  protected readonly title = signal('Thirdproject');
}
