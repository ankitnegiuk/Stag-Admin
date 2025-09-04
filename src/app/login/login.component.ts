import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2'
import { FormControl, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { ServicesService } from '../shared/services/services.service';
import { ApiUrl } from '../shared/services/apiUrl';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { AuthService } from '../shared/AuthService/auth.service';
import * as CryptoJS from 'crypto-js';
import { CookieService } from 'ngx-cookie-service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  keepLoggedIn: any;
  encryptedEmail: any;
  encryptedPassword: any;
  decryptedEmail: any;
  decryptedPassword: any;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private serviceServices: ServicesService,
    private toaster: ToastrService,
    private spinner: NgxSpinnerService,
    private authService: AuthService,
    private cookieService: CookieService

  ) { }

  ngOnInit(): void {

    // NOTE !!!!important:-  3 stands for email and 4 stands for password
    if (this.cookieService.get('3').length > 1 && this.cookieService.get('4').length > 1) {
      this.decryptEmailPwd(this.cookieService.get('3'), this.cookieService.get('4'));
    }
  }

  model: any = { email: '', password: '' }
  SECRET_KEY = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]\:;?><,./-=';


  onSubmit(model: any) {
    this.model.email == this.model.email.trim();
    this.model.password == this.model.password.trim();
    var obj = {
      email: model.email,
      password: model.password,
    }
    this.spinner.show();
    this.authService.loggedin = this.keepLoggedIn
    this.serviceServices.postRequest(ApiUrl.login, obj).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this.spinner.hide();
          localStorage.setItem('Token', res.jwtToken)
          // sessionStorage.setItem('Token', res.jwtToken)
          // ***** saving encrypted email and password in cookies *****
          this.saveIdPwdInCookkies();
          this.router.navigateByUrl('/dashboard');
          this.toaster.success(res.message)
        } else if (res.success == false) {
          this.spinner.hide();
          this.toaster.error(res.message)
        }
      },
      error: (err: any) => {
        this.spinner.hide();
        var errorMessage = err.error.message;
        if (errorMessage) {
          this.toaster.error(errorMessage);
        } else {
          var messages1 = err;
          if (messages1.status == 404) {
            this.toaster.error('HttpErrorResponse 404 Page Not Found');
          }
          if (messages1.status == !404) {
            this.toaster.error('Unknown Error');
          }
        }
      }
    })

  }
  checked = false;

  rememberMe() {
    this.checked = !this.checked;
    // console.log(this.checked)
  }

  toForgotPassword(model: any) {
    this.router.navigate(['/password-verification'], { relativeTo: this.route });

  }
  show: boolean = false;
  checkboxFlag: any = ['dfgdfg']

  togglePassword() {
    this.show = !this.show
  }


  saveIdPwdInCookkies() {
    // checking if remember button is cheked or not
    if (this.checked == true) {
      // encrypting email (3) & password (4)
      this.model.email == this.model.email.trim();
      this.model.password == this.model.password.trim();

      this.encryptedEmail = CryptoJS.AES.encrypt(this.model.email, this.SECRET_KEY).toString();
      this.encryptedPassword = CryptoJS.AES.encrypt(this.model.password, this.SECRET_KEY).toString();
      // saving encrypted email (3) & password (4) in cookies
      this.cookieService.set('3', this.encryptedEmail);
      this.cookieService.set('4', this.encryptedPassword);
    }
  }

  decryptEmailPwd(email: any, pwd: any) {
    // decripting email (3) and password (4) from cookies
    this.decryptedEmail = CryptoJS.AES.decrypt(email, this.SECRET_KEY).toString(CryptoJS.enc.Utf8);
    this.decryptedPassword = CryptoJS.AES.decrypt(pwd, this.SECRET_KEY).toString(CryptoJS.enc.Utf8);
    // setting prefill values in login form
    this.model.email = this.decryptedEmail
    this.model.password = this.decryptedPassword
    // this.loginForm.controls['email'].setValue(this.decryptedEmail);
    // this.loginForm.controls['password'].setValue(this.decryptedPassword);
  }

  ngOnDestroy(): void {
    this.model = { email: '', password: '' }
    localStorage.removeItem('email');
  }



}
