import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IUserCredentials } from '../../models/users';
@Component({
  selector: 'app-sing-in-component',
  imports:[FormsModule, CommonModule],
  standalone:true,
  templateUrl: './sing-in-component.html',
  styleUrl: './sing-in-component.css',
})
export class SingInComponent {

   credentials:IUserCredentials = { email:"" , password:"" };
    

   signIn(){

   }
}
