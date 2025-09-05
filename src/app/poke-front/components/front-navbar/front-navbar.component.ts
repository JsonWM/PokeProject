import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'


@Component({
  selector: 'app-front-navbar',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './front-navbar.component.html',
})
export class FrontNavbarComponent { 

  

  private fb = inject(FormBuilder)

  
}
