import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ServicesService } from 'src/app/shared/services/services.service';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ToastrService } from 'ngx-toastr';
import { empty } from 'rxjs';
import { NgxSpinnerService } from 'ngx-spinner';


@Component({
  selector: 'app-products-details',
  templateUrl: './products-details.component.html',
  styleUrls: ['./products-details.component.css']
})
export class ProductsDetailsComponent implements OnInit {

  name: any = 'midCenter';
  logo: any = 'topLeft';
  qr: any = 'bottomLeft'
  nfc: any = 'topRight';
  productForm!: FormGroup;
  submitted = false;
  id: any;
  nfcStatciColor = '#B5986B'
  PositionMatched = false
  Cardvalue: any;
  ImpersonalCheck = true;
  StandardCheck = true;
  Editing = false;
  FormIdData: any;

  constructor(
    private router: Router,
    private ServicesService: ServicesService,
    private toaster: ToastrService,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {
    this.productForm = new FormGroup({
      heading: new FormControl('', [Validators.required]),
      // description: new FormControl('', [Validators.required]),
      price: new FormControl('', [Validators.required]),
      plnPrice: new FormControl('', [Validators.required]),
      usdPrice: new FormControl('', [Validators.required]),
      discountPrice: new FormControl('', [Validators.required]),
      action: new FormControl('', [Validators.required]),
      cardType: new FormControl('', [Validators.required])
    })
    this.getProductDetails()
  }

  // validations
  get f(): { [key: string]: AbstractControl } {
    return this.productForm.controls;
  }


  ValidatePosition() {
    if (this.name == this.logo) {
      this.toaster.error("Items can not be on same position.");
      this.PositionMatched = true
      return;

    } else if (this.name == this.qr) {
      if (this.name == '') {
        this.PositionMatched = false;
      } else {
        this.toaster.error("Items can not be on same position.");
        this.PositionMatched = true
        return;
      }
    } else if (this.name == this.nfc) {
      this.toaster.error("Items can not be on same position.");
      this.PositionMatched = true
      return;
    }
    if (this.logo == this.qr) {
      this.toaster.error("Items can not be on same position.");
      this.PositionMatched = true
      return;
    } else if (this.logo == this.nfc) {
      this.toaster.error("Items can not be on same position.");
      this.PositionMatched = true
      return;
    }
    if (this.qr == this.nfc) {
      this.toaster.error("Items can not be on same position.");
      this.PositionMatched = true
      return;
    }
    // if(this.qr.value && this.name.value === '' ){
    //   this.PositionMatched = false;
    // }
    else {
      this.PositionMatched = false;
    }
  }

  changeNamePosition(position: any) {
    this.name = position;
    if (this.name == this.logo) {
      this.toaster.error("Items can not be on same position.");
    } else if (this.name == this.qr) {
      this.toaster.error("Items can not be on same position.");
    } else if (this.name == this.nfc) {
      this.toaster.error("Items can not be on same position.");
    }
  }

  changeLogoPosition(position: any) {
    this.logo = position;
    if (this.logo == this.name) {
      this.toaster.error("Items can not be on same position.");
    } else if (this.logo == this.qr) {
      this.toaster.error("Items can not be on same position.");
    } else if (this.logo == this.nfc) {
      this.toaster.error("Items can not be on same position.");
    }
  }

  changeQrPosition(position: any) {
    this.qr = position;
    if (this.qr == this.name) {
      this.toaster.error("Items can not be on same position.");
    } else if (this.qr == this.logo) {
      this.toaster.error("Items can not be on same position.");
    } else if (this.qr == this.nfc) {
      this.toaster.error("Items can not be on same position.");
    }
  }
  changeNFCPosition(position: any) {
    this.nfc = position;
    if (this.nfc == this.name) {
      this.toaster.error("Items can not be on same position.");
    } else if (this.nfc == this.logo) {
      this.toaster.error("Items can not be on same position.");
    } else if (this.nfc == this.qr) {
      this.toaster.error("Items can not be on same position.");
    }
  }

  submit() {
    this.submitted = true;
    if (this.productForm.invalid) {
      for (const control of Object.keys(this.productForm.controls)) {
        this.productForm.controls[control].markAsTouched();
      }
      return;
    }
    this.ValidatePosition();
    if (this.PositionMatched == true) {
      return;
    }
    if (this.productForm.value['discountPrice'] > 100) {
      this.toaster.warning("Discount can not exceed 100%");
      return
    }
    var obj = {};
    if (this.Cardvalue == 3) {
      obj = {
        heading: this.productForm.value['heading'],
        // description: this.productForm.value['description'],
        price: +this.productForm.value['price'],
        plnPrice: +this.productForm.value['plnPrice'],
        usdPrice: +this.productForm.value['usdPrice'],
        discountPrice: +this.productForm.value['discountPrice'],
        action: +this.productForm.value['action'],
        cardType: this.productForm.value['cardType'],
        namePosition: '',
        logoPosition: this.logo,
        QRPosition: '',
        nfcPosition: this.nfc,
      }
    } else if (this.Cardvalue == 2) {
      obj = {
        heading: this.productForm.value['heading'],
        // description: this.productForm.value['description'],
        price: +this.productForm.value['price'],
        plnPrice: +this.productForm.value['plnPrice'],
        usdPrice: +this.productForm.value['usdPrice'],
        discountPrice: +this.productForm.value['discountPrice'],
        action: +this.productForm.value['action'],
        cardType: this.productForm.value['cardType'],
        namePosition: '',
        logoPosition: this.logo,
        QRPosition: this.qr,
        nfcPosition: this.nfc,
      }
    }
    else {
      obj = {
        heading: this.productForm.value['heading'],
        // description: this.productForm.value['description'],
        price: +this.productForm.value['price'],
        plnPrice: +this.productForm.value['plnPrice'],
        usdPrice: +this.productForm.value['usdPrice'],
        discountPrice: +this.productForm.value['discountPrice'],
        action: +this.productForm.value['action'],
        cardType: this.productForm.value['cardType'],
        namePosition: this.name,
        logoPosition: this.logo,
        QRPosition: this.qr,
        nfcPosition: this.nfc
      };
    }
    if (this.id == null) {
      this.spinner.show();
      this.ServicesService.postRequest(ApiUrl.addCard, obj).subscribe({
        next: (res: any) => {
          var message = res.message;
          this.toaster.success(res.message);
          this.router.navigateByUrl('/dashboard/products')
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
    this.ServicesService.PutReqWithIdAndData(ApiUrl.updateCard, this.id, obj).subscribe({
      next: (res: any) => {
        var message = res.message;
        this.toaster.success(res.message);
        this.router.navigateByUrl('/dashboard/products')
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

  onImpersonal(val: any) {
    this.Cardvalue = val;
    if (val == 3) {
      this.ImpersonalCheck = false;
      this.name = ''
      this.qr = ''
    } else if (val == 2) {
      this.ImpersonalCheck = true;
      this.StandardCheck = false;
      this.name = '';
    } else {
      this.ImpersonalCheck = true;
      this.StandardCheck = true;
      this.name = 'midCenter';
      this.qr = 'bottomLeft'
    }
  }

  getProductDetails() {
    this.route.params.subscribe((res: any) => {
      this.id = res.id;
    });
    if (this.id != null) {
      this.Editing = true
      this.ServicesService.getReqWithId(ApiUrl.getProductById, this.id).subscribe({
        next: (res: any) => {
          this.FormIdData = res.data
          this.productForm = new FormGroup({
            heading: new FormControl(this.FormIdData.heading, [Validators.required]),
            price: new FormControl(this.FormIdData.price, [Validators.required]),
            plnPrice: new FormControl(this.FormIdData.plnPrice, [Validators.required]),
            usdPrice: new FormControl(this.FormIdData.usdPrice, [Validators.required]),
            discountPrice: new FormControl(this.FormIdData.discountPrice, [Validators.required]),
            action: new FormControl(this.FormIdData.action, [Validators.required]),
            cardType: new FormControl(this.FormIdData.cardType, [Validators.required])
          });
          this.name = this.FormIdData.namePosition;
          this.logo = this.FormIdData.logoPosition;
          this.qr = this.FormIdData.QRPosition;
          this.nfc = this.FormIdData.nfcPosition;
          if (this.FormIdData.cardType == 3) {
            this.ImpersonalCheck = false;
          } else if (this.FormIdData.cardType == 2) {
            this.StandardCheck = false;
          } else {
            this.ImpersonalCheck = true;
            this.StandardCheck = true;
          }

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

  ngOnDestroy(): void {
    this.Editing = false

  }

}
