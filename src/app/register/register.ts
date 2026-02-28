import { CommonModule, DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { Form, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSliderModule } from '@angular/material/slider';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MatButtonModule, MatCheckboxModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatSlideToggleModule, MatDatepickerModule, MatNativeDateModule, MatSliderModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  userName: string = '';
  email: string = ''
  password: string = '';
  gender: string = '';
  birthDate!: Date;
  address: string = '';
  country: string = '';
  angularSkillLevel: number = 5;
  agreeToTerms: boolean = false;
  receiveUpdates: boolean = false;
  submitted = false;
  minSkillLevel = 1;
  maxSkillLevel = 10;

  countries = ['Philippines', 'Japan', 'Korea', 'Indonesia', 'Other'];

  formdata: FormGroup = new FormGroup({
    userName: new FormControl(''),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
    gender: new FormControl('', Validators.required),
    birthDate: new FormControl('', Validators.required),
    address: new FormControl(''),
    country: new FormControl(''),
    angularSkillLevel: new FormControl(5),
    agreeToTerms: new FormControl(false),
    receiveUpdates: new FormControl(false)
  });

  onClickSubmit(data: {
    userName: string;
    email: string;
    password: string;
    gender: string;
    birthDate: Date;
    address: string;
    country: string;
    angularSkillLevel: number;
    agreeToTerms: boolean;
    receiveUpdates: boolean;
  })
  {
    this.submitted = true;
    this.userName = data.userName;
    this.email = data.email;
    this.password = data.password;
    this.gender = data.gender;
    this.birthDate = data.birthDate;
    this.address = data.address;
    this.country = data.country;
    this.angularSkillLevel = data.angularSkillLevel;
    this.agreeToTerms = data.agreeToTerms;
    this.receiveUpdates = data.receiveUpdates;

    if (this.formdata.valid) {
      console.log('Form Submitted!', this.formdata.value);
    } else {
      console.log('Form is not valid');
    }
  }
}
