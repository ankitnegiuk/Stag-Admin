import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-upgrade-request-details',
  templateUrl: './upgrade-request-details.component.html',
  styleUrls: ['./upgrade-request-details.component.css']
})
export class UpgradeRequestDetailsComponent implements OnInit {

  status: any;
  id: any;
  UserReqDetails: any;
  ProfileImage: any;
  Name: any;
  Job: any;
  imgBaseUrl: string = environment.imgBaseUrl;

  constructor(
    private router: Router,
    private ServicesService: ServicesService,
    private toaster: ToastrService,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {
    this.GetDetails();
  }


  model: any = {
    email: '', phoneNo: '', bio: ''
    , city: ''
  }

  redirect() {
    this.router.navigateByUrl('/dashboard/upgrade-request');
  }

  GetDetails() {
    this.route.params.subscribe((res: any) => {
      this.id = res.id;
    });
    this.spinner.show();
    this.ServicesService.GetUpgradeSpecific(ApiUrl.requestsById, this.id).subscribe({
      next: (res: any) => {
        // console.log(res)
        this.UserReqDetails = res.data;
        this.model.email = this.UserReqDetails?.userId?.email;
        this.model.phoneNo = this.UserReqDetails?.userId?.phoneNumber;
        this.model.bio = this.UserReqDetails?.userId?.bio;
        this.model.city = this.UserReqDetails?.userId?.city;
        if (this.UserReqDetails?.userId?.profileImage) {
          this.ProfileImage = this.imgBaseUrl + this.UserReqDetails?.userId?.profileImage;
        } else if (!this.UserReqDetails?.userId?.profileImage) {
          this.ProfileImage = false
        }
        this.Name = this.UserReqDetails?.userId?.firstName + ' ' + this.UserReqDetails?.userId?.lastName;
        this.Job = this.UserReqDetails?.userId?.jobPosition;
        this.status = this.UserReqDetails?.status;
        this.spinner.hide();
      }, error: (err: any) => {
        this.spinner.hide();
        if (err.error) {
          var errorMessage = err.error.message;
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

  Submit(val: any) {
    var obj = {
      status: val
    }
    this.ServicesService.EditUpgradeReq(ApiUrl.requestUpdate, this.id, obj).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this.toaster.success(res.message);
        } else {
          this.toaster.info(res.message);
        }
        this.router.navigateByUrl('/dashboard/upgrade-request');
      }, error: (err: any) => {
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

  reject() {

  }


}
