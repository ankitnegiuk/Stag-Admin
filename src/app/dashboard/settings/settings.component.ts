import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {

  ArrayToShow: any
  obj1: any
  EditedPage = false
  deviceName: any
  dataTypes: any = []
  deviceType: any
  obj: any
  SendingArray: any = []
  Editing = false;
  UpdateArray: any = []
  shippingArray: any
  shippingForm!: FormGroup;
  TermsConditionForm!: FormGroup;

  submitted = false;
  id: any;
  companyCardsPriceForm!: FormGroup;
  update: any = false;

  submitted1 = false;
  model: any = { Terms: '' }

  countryCharges: any;

  constructor(
    private router: Router,
    private ServicesService: ServicesService,
    private toaster: ToastrService,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {

    this.getData();

    this.shippingForm = new FormGroup({
      country: new FormControl('', [Validators.required]),
      price: new FormControl('', [Validators.required]),
      plnPrice: new FormControl('', [Validators.required]),
      usdPrice: new FormControl('', [Validators.required]),

    });
  }

  get f(): { [key: string]: AbstractControl } {
    return this.shippingForm.controls;
  }

  getData() {
    this.ServicesService.getRequest(ApiUrl.getCountryCharges).subscribe({
      next: (res: any) => {
        this.countryCharges = res.data
      },
      error: (err: any) => {
        console.log(err)
      }
    })
  }

  addData() {
    this.submitted = true;
    if (this.shippingForm.invalid) {
      for (const control of Object.keys(this.shippingForm.controls)) {
        this.shippingForm.controls[control].markAsTouched();
      }
      this.submitted = true;
      return;
    }

    var obj = {
      "euroCharges": this.shippingForm.controls['price'].value,
      "plnCharges": this.shippingForm.controls['plnPrice'].value,
      "country": this.shippingForm.controls['country'].value,
      "usdCharges": this.shippingForm.controls['usdPrice'].value,
      // "currency": this.shippingForm.controls['currency'].value

    }
    this.ServicesService.postRequest(ApiUrl.addCountryCharges, obj).subscribe({
      next: (res: any) => {
        this.getData();

        this.submitted = false;
        this.shippingForm.reset();

        this.toaster.success(res.message)
      },
      error: (err: any) => {
        console.log(err)
      }
    })
  }

  edit(id: any) {
    this.spinner.show();
    this.update = true;
    this.id = id;
    this.ServicesService.getRequest(ApiUrl.getChargesById + this.id).subscribe({
      next: (res: any) => {
        this.shippingForm.controls['country'].setValue(res?.data?.country);
        this.shippingForm.controls['price'].setValue(res?.data?.euroCharges);
        this.shippingForm.controls['plnPrice'].setValue(res?.data?.plnCharges);
        this.shippingForm.controls['usdPrice'].setValue(res?.data?.usdCharges);
        // this.shippingForm.controls['currency'].setValue(res?.data?.currency);

        this.spinner.hide();
      },
      error: (err: any) => {
        console.log(err)
      }
    })
  }

  updateData() {
    this.spinner.show();
    this.submitted = true;
    if (this.shippingForm.invalid) {
      for (const control of Object.keys(this.shippingForm.controls)) {
        this.shippingForm.controls[control].markAsTouched();
      }
      this.submitted = false;
      return;
    }

    var obj = {
      "euroCharges": this.shippingForm.controls['price'].value,
      "country": this.shippingForm.controls['country'].value,
      "plnCharges": this.shippingForm.controls['plnPrice'].value,
      "usdCharges": this.shippingForm.controls['usdPrice'].value,
      // "currency": this.shippingForm.controls['currency'].value
    }
    this.ServicesService.putRequest(ApiUrl.updateChargesById + this.id, obj).subscribe({
      next: (res: any) => {
        this.update = false;
        this.getData()
        this.toaster.success(res.message)
        this.submitted = false;
        this.shippingForm.reset();
        this.spinner.hide();
      },
      error: (err: any) => {
        console.log(err)
      }
    })
  }

}
