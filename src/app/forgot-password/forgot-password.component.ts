import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from '../shared/services/apiUrl';
import { ServicesService } from '../shared/services/services.service';
import { NgOtpInputConfig } from 'ng-otp-input';
import { Directive, HostListener, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit {

  constructor(private router: Router, private route: ActivatedRoute,private cdr: ChangeDetectorRef,
    private spinner: NgxSpinnerService, private serviceServices: ServicesService, private toaster: ToastrService) { }


  ngOnInit(): void {
    this.cdr.detectChanges();

  }

  model: any = { email: '' }

  show:boolean= false


  onSubmit(model: any) {
    this.spinner.show();
    this.model.email==this.model.email.trim();
    this.serviceServices.postRequest(ApiUrl.forgotPassword, model).subscribe({
      next: (res: any) => {
        if (res.message == "OTP sent on Registered Email") {
          this.toaster.success(res.message);
          this.show=true
          localStorage.setItem('email', res.data.email);
          this.spinner.hide();
        } else {
          this.spinner.hide();
          this.toaster.error(res.message);
          return;
        }
      }, error: (err: any) => {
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
    });
  }

  otp: any; showOtpComponent = true;

  @ViewChild("ngOtpInput", { static: false }) ngOtpInput: any;
  config = { allowNumbersOnly: true, length: 4, isPasswordInput: false, disableAutoFocus: false, placeholder: "*", inputStyles: { width: "50px", height: "50px", }, };

  Again() {
    this.router.navigate(['/new-password'], { relativeTo: this.route });
  }

  otpConfig: NgOtpInputConfig = {
    allowNumbersOnly: true,
    length: 4,
    isPasswordInput: false,
    disableAutoFocus: false,
    placeholder: '',
    inputStyles: {
      'display': 'flex',
      'border': 'solid 1px #d6dbe7'
    },
    containerStyles: {
      'display': 'flex'
    },
    inputClass: 'each_input',
    containerClass: 'all_inputs'
  };

  pinModelChange(string: any, event: any) {
    this.OtpValue = event;
  }


  OtpValue: any
  timeLeft: number = 60;
  interval: any;


  onSubmitValue() {
    if (this.OtpValue == undefined) {
      this.toaster.error("OTP is required");
      return;
    }else if (this.OtpValue != undefined) {
      if (this.OtpValue.length == 0){
        this.toaster.error("OTP is required");
        return;
      }else if(this.OtpValue.length < 4){
          this.toaster.warning("Invalid OTP");
          return;
      }
    }

    var obj = {
      email: localStorage.getItem('email'),
      forgotOTP: +this.OtpValue
    }
    this.spinner.show();
    this.serviceServices.postRequest(ApiUrl.verifyOTP, obj).subscribe({
      next: (res: any) => {
        if (res.message == "Verified Successfully") {
          this.toaster.success(res.message);
          this.spinner.hide();
          this.router.navigate(['/new-password'], { relativeTo: this.route });
        } else {
          this.spinner.hide();
          this.toaster.error(res.message);
          return;
        }
      }, error: (err: any) => {
        this.spinner.hide();
        var errorMessage = err.error.message;
        this.toaster.error(errorMessage);
        var messages1 = err;
        if (messages1.status == 404) {
          this.toaster.error('HttpErrorResponse 404 Page Not Found');
        }
        if (messages1.status == !404) {
          this.toaster.error('Unknown Error');
        }
      }
    });
  }

  ResendOtp() {
    var obj = {
      email: localStorage.getItem('email')
    }

    this.serviceServices.putRequest(ApiUrl.resendOTP, obj).subscribe({
      next: (res: any) => {
        if (res.message == "Resend Successfully") {
          this.toaster.success(res.message);
          return
        } else {
          this.toaster.info(res.message);
          return;
        }
      }, error: (err: any) => {
        var errorMessage = err.error.message;
        this.toaster.error(errorMessage);
        var messages1 = err;
        if (messages1.status == 404) {
          this.toaster.error('HttpErrorResponse 404 Page Not Found');
        }
        if (messages1.status == !404) {
          this.toaster.error('Unknown Error');
        }
      }
    });
  }

}
