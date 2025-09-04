import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from '../shared/services/apiUrl';
import { ServicesService } from '../shared/services/services.service';

@Component({
  selector: 'app-new-password',
  templateUrl: './new-password.component.html',
  styleUrls: ['./new-password.component.css']
})
export class NewPasswordComponent implements OnInit {

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private serviceServices: ServicesService,
    private spinner: NgxSpinnerService,
    private toaster: ToastrService
  ) {
    if (localStorage.getItem('email') == null) {
      this.router.navigateByUrl('/login')
    }
  }

  ngOnInit(): void {

  }
  model: any = { password: '', Repassword: '' }

  onSubmit(model: any) {
    if (this.model.password == this.model.Repassword) {
      this.model.password == this.model.password.trim();
      var obj = {
        email: localStorage.getItem('email'),
        password: model.password
      }

      if (localStorage.getItem('email') == null) {
        return
      }
      this.spinner.show();
      this.serviceServices.putRequest(ApiUrl.resetPassword, obj).subscribe({
        next: (res: any) => {
          if (res.message == "Updated Successfully.") {
            this.toaster.success(res.message);
            this.spinner.hide();
            this.router.navigateByUrl('/login');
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
    } else {
      this.toaster.error('New password and confirm password must be same.');
    }
  }

  show: boolean = false;
  show1: boolean = false;

  togglePassword() {
    this.show = !this.show
  }
  togglePassword1() {
    this.show1 = !this.show1
  }

}
