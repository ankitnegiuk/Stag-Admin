import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-coupon-form',
  templateUrl: './coupon-form.component.html',
  styleUrls: ['./coupon-form.component.css']
})
export class CouponFormComponent implements OnInit {

  couponForm!: FormGroup;
  submitted = false;
  id: any;
  Editing = false;
  couponData: any;
  DiscountType: any = ['FLAT', 'Percentage']
  Discountvalue: any


  constructor(
    private router: Router,
    private ServicesService: ServicesService,
    private toaster: ToastrService,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService,
    private datePipe: DatePipe,

  ) { }

  ngOnInit(): void {
    this.couponForm = new FormGroup({
      couponTitle: new FormControl('', [Validators.required]),
      couponCode: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      couponType: new FormControl('', [Validators.required]),
      action: new FormControl('', [Validators.required]),
      discount: new FormControl('', [Validators.required]),
      validtill: new FormControl(''),
    })
    this.getCouponDetails()
  }

  // validations
  get f(): { [key: string]: AbstractControl } {
    return this.couponForm.controls;
  }




  submit() {
    this.submitted = true;
    if (this.couponForm.invalid) {
      for (const control of Object.keys(this.couponForm.controls)) {
        this.couponForm.controls[control].markAsTouched();
      }
      return;
    }
    if (this.couponForm.value['discount'] > 100 && this.Discountvalue == "PERCENTAGE") {
      this.toaster.warning("Discount can not exceed 100%");
      return
    }
    var obj = {};
    var date = this.couponForm.value['validtill'];
    // console.log(date)
    if (date != '' || date != null || date != undefined) {
      date = this.datePipe.transform(
        this.couponForm.value['validtill'],
        'yyyy-MM-dd'
      );
    }
    // console.log(date)
    obj = {
      couponName: this.couponForm.value['couponTitle'].trim(),
      couponCode: this.couponForm.value['couponCode'].trim(),
      couponDescription: this.couponForm.value['description'].trim(),
      couponType: this.couponForm.value['couponType'],
      status: +this.couponForm.value['action'],
      discount: this.couponForm.value['discount'],
      validTill: date,

    }

    // console.log(obj)

    if (this.id == null) {
      this.spinner.show();
      this.ServicesService.postRequest(ApiUrl.addcoupon, obj).subscribe({
        next: (res: any) => {
          this.toaster.success(res.message);
          this.router.navigateByUrl('/dashboard/coupons')
          this.spinner.hide();
        },
        error: (err: any) => {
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
    } else
      this.spinner.show();
    this.ServicesService.PutReqWithIdAndData(ApiUrl.updatecoupon, this.id, obj).subscribe({
      next: (res: any) => {
        // console.log(res)
        this.toaster.success(res.message);
        this.router.navigateByUrl('/dashboard/coupons')
        this.spinner.hide();
      },
      error: (err: any) => {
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



  getCouponDetails() {
    this.route.params.subscribe((res: any) => {
      this.id = res.id;
    });
    if (this.id != null) {
      this.Editing = true
      this.spinner.show()
      this.ServicesService.getReqWithId(ApiUrl.couponbyid, this.id).subscribe({
        next: (res: any) => {
          // console.log(res);
          this.couponData = res.data
          // validtill: new FormControl('', [Validators.required]),

          this.couponForm.controls['couponTitle'].setValue(this.couponData.couponName);
          this.couponForm.controls['couponCode'].setValue(this.couponData.couponCode);
          this.couponForm.controls['description'].setValue(this.couponData.couponDescription);
          this.couponForm.controls['couponType'].setValue(this.couponData.couponType);
          this.couponForm.controls['action'].setValue(this.couponData.status);
          this.couponForm.controls['discount'].setValue(this.couponData.discount);
          if(this.couponData?.validTill){
            var apiDate = new Date(this.couponData.validTill);
            var formattedDate = this.datePipe.transform(
              apiDate,
              'medium'
            );
            this.couponForm.controls['validtill'].setValue(apiDate);
          }

          this.spinner.hide()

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
      }
      );
    }
  }


  onDiscountTypeClick(val: any) {
    this.Discountvalue = val;

  }

  ngOnDestroy(): void {
    this.Editing = false

  }

}
