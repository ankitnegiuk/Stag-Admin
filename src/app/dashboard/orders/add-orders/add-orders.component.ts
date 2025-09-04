import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';

import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';
import { NgSelectModule, NgOption } from '@ng-select/ng-select';
import { map } from 'rxjs/operators'
import { ExcelService } from 'src/app/shared/excel.service';
import { ToastrService } from 'ngx-toastr';
import * as _ from 'lodash';
import * as XLSX from 'XLSX'

@Component({
  selector: 'app-add-orders',
  templateUrl: './add-orders.component.html',
  styleUrls: ['./add-orders.component.css']
})
export class AddOrdersComponent implements OnInit {


  selectedCity: any;
  selectedCityIds!: string[];
  selectedCityName = 'Vilnius';
  selectedCityId!: number;
  selectedUserIds!: number[];
  price: any = 0
  AddOrder: any
  submitted = false;
  totalprice: any
  orderPrice: any
  cardtypeId: any
  touch1 = false
  discountPrice: any
  fractionSize: number = 2;
  OrderForm!: FormGroup;
  cardTypeOptions: any
  OwnersList: any
  validPrice: boolean = true;
  shippingcharge: any
  ShippingArray: any
  firstNameandLastName: any = []
  arraysearch: any = []
  ownerid: any
  select: any
  email: any
  shippingchange: any


  // order card
  side = 1;
  logoPos = false
  logoPos2 = false
  UserOrderDetails: any
  cardDetails: any
  nfcStaticColor: any = '#B5986B'
  frontCardColor: any = '#000000'
  backCardColor: any = '#000000'
  logoURL = 'assets/images/products/stag.png';
  logoURLBack = 'assets/images/products/stag.png';
  customLogo: any;
  customLogoBack: any;
  showClose = false;
  logoSize: any = '100px';
  logoSize3: any = '50px';
  logoSize4: any = 'auto';
  showBackClose = false
  logoSizeBack: any = '100px';
  logoSize5: any = '50px';
  logoSize6: any = 'auto';
  designUploaded = false
  designUploaded1 = false
  FrontDesignUrl: any
  BackDesignUrl: any
  customCardFileName: any;
  customCardBackFileName: any;
  showCustom: boolean = false;
  showCustomBack: boolean = false;

  hideBackLogo: boolean = false;
  frontUploadCustomCard: any;
  backUploadCustomCard: any;
  customCardUrl: any = '';
  customCardUrlBack: any = '';
  showNFC: boolean = true;
  showLogo: boolean = true;
  showLogoFront: boolean = true;
  uploadApprove = false;
  passData = true;
  excelData: any = []
  quantity = 1;
  showBackQR = false;
  showFrontQR = true;

  showFrontQRPersonal = false;
  showBackQRPersonal = false;

  frontLogo: any;
  backLogo: any;
  excelName: any = '';
  excel: any;
  personalCards: any = [{}]
  showQuantity: boolean = true;
  backStaticLogo: boolean = true;
  frontStaticLogo: boolean = true;

  // logo direction
  frontMarginLeft: any = '0px';
  frontMarginTop: any = '0px';
  frontMarginRight: any = '0px';
  frontMarginBottom: any = '0px';
  backRight: any = '0px';
  backBottom: any = '0px';

  // light dark logo
  stagCardFrontLogoUrl: any = 'assets/images/buy now/stag.png'
  stagCardBackLogoUrl: any = 'assets/images/buy now/stag.png'
  logoShade: boolean = true;
  logoShade1: boolean = true;
  frontlogoShadeType: any = 1;
  backlogoShadeType: any = 1;

  // default curreny
  currency: any = "PLN";
  currencyName: any = "PLN";
  currencyArray = ['PLN', 'USD', 'EUR'];

  // QR POSITIONS
  frontQRMarginLeft: any = '0px';
  frontQRMarginTop: any = '0px';
  frontQRMarginRight: any = '0px';
  frontQRMarginBottom: any = '0px';
  backQRMarginLeft: any = '0px';
  backQRMarginTop: any = '0px';

  cardHolderEmail: any;
  selectedFont: string = 'unset';

  constructor(
    private router: Router,
    private ServicesService: ServicesService,
    private toaster: ToastrService,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService,
    private excelService: ExcelService,

  ) {
    this.getlist();
  }




  ngOnInit(): void {

    this.getShippingPrice();
    this.cardtypeId = ""
    this.OrderForm = new FormGroup({
      card: new FormControl('', [Validators.required]),
      cardType: new FormControl('', [Validators.required]),
      Owners: new FormControl('', [Validators.required]),
      yourName: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,3}$')]),
      address: new FormControl('', [Validators.required]),
      country: new FormControl('', [Validators.required]),
      company: new FormControl(''),
      apartment: new FormControl(''),
      city: new FormControl('', [Validators.required]),
      postalCode: new FormControl('', [Validators.required]),
      ShippingMethod: new FormControl('', [Validators.required]),
      VAT: new FormControl(''),
      price: new FormControl('0', [Validators.min(0)]),
      quantity: new FormControl('1', [Validators.required, Validators.min(1)]),
      excelName: new FormControl(''),
      currency: new FormControl('PLN', [Validators.required])
    });

  }



  SelectCard(val: any) {
    this.touch1 = true
    this.logoPos = false;
    this.logoPos2 = false;
    this.cardTypeOptions.filter((x: any) => {
      if (x._id == val) {
        this.cardDetails = x;
      }
    })

    // console.log(this.cardDetails)
    if (val.length > 0) {
      if (this.currency == 'EUR') {
        this.orderPrice = this.cardTypeOptions.find((item: any) => item._id == val).price
      } else if (this.currency == "PLN") {
        this.orderPrice = this.cardTypeOptions.find((item: any) => item._id == val).plnPrice
      } else if (this.currency == 'USD') {
        this.orderPrice = this.cardTypeOptions.find((item: any) => item._id == val).usdPrice
      }

      var Precentagetodeducted = this.cardTypeOptions.find((item: any) => item._id == val).discountPrice;
      this.orderPrice = this.orderPrice - (this.orderPrice * (Precentagetodeducted / 100))

      var quantity: number = this.OrderForm.value['quantity']
      var shippingCharges = this.OrderForm.value['price']
      shippingCharges = +shippingCharges

      this.totalprice = this.orderPrice * quantity + shippingCharges
      this.cardtypeId = val
    }
  }

  changetotalprice(val: any) {
    if (this.cardtypeId.length > 0) {
      if (this.currency == 'PLN') {
        this.orderPrice = this.cardTypeOptions.find((item: any) => item._id == this.cardtypeId).plnPrice;
      } else if (this.currency == 'EUR') {
        this.orderPrice = this.cardTypeOptions.find((item: any) => item._id == this.cardtypeId).price;
      } else if (this.currency == 'USD') {
        this.orderPrice = this.cardTypeOptions.find((item: any) => item._id == this.cardtypeId).usdPrice;
      }
      var Precentagetodeducted = this.cardTypeOptions.find((item: any) => item._id == this.cardtypeId).discountPrice;
      this.orderPrice = this.orderPrice - (this.orderPrice * (Precentagetodeducted / 100))
      var quantity: number;
      if (this.showFrontQRPersonal || this.showBackQRPersonal) {
        quantity = 1;
      } else {
        quantity = this.OrderForm.value['quantity'];
      }
      // console.log(quantity)
      var value = +val
      this.shippingchange = value
      this.totalprice = +this.orderPrice * quantity + value
    }
  }

  changetotalprice1(val: any) {
    if (this.cardtypeId.length > 0) {
      if (this.currency == 'PLN') {
        this.orderPrice = this.cardTypeOptions.find((item: any) => item._id == this.cardtypeId).plnPrice;
      } else if (this.currency == 'EUR') {
        this.orderPrice = this.cardTypeOptions.find((item: any) => item._id == this.cardtypeId).price;
      } else if (this.currency == 'USD') {
        this.orderPrice = this.cardTypeOptions.find((item: any) => item._id == this.cardtypeId).usdPrice;
      }
      var Precentagetodeducted = this.cardTypeOptions.find((item: any) => item._id == this.cardtypeId).discountPrice;
      this.orderPrice = this.orderPrice - (this.orderPrice * (Precentagetodeducted / 100))
      var value = +val
      if (this.shippingchange == undefined) {
        this.shippingchange = 0
      }
      this.totalprice = +this.orderPrice * value + this.shippingchange
    }
  }

  SelectOwner() {

    var name: any = this.OrderForm.value['Owners']
    if (name != null && name != undefined) {
      this.ownerid = this.arraysearch.find((item: any) => item.name == name).id;
      this.email = this.arraysearch.find((item: any) => item.name == name).email;
    }

  }

  getcards() {
    this.spinner.show();

    // reset card design when changing card type
    this.side = 1;
    this.logoPos = false
    this.logoPos2 = false
    this.UserOrderDetails = '';
    this.cardDetails = '';
    this.nfcStaticColor = '#B5986B'
    this.frontCardColor = '#000000'
    this.backCardColor = '#000000'
    this.logoURL = 'assets/images/products/stag.png';
    this.logoURLBack = 'assets/images/products/stag.png';
    this.customLogo = '';
    this.customLogoBack = '';
    this.showClose = false;
    this.logoSize = '100px';
    this.logoSize3 = '50px';
    this.logoSize4 = 'auto';
    this.showBackClose = false
    this.logoSizeBack = '100px';
    this.logoSize5 = '50px';
    this.logoSize6 = 'auto';
    this.designUploaded = false
    this.designUploaded1 = false
    this.FrontDesignUrl = '';
    this.BackDesignUrl = '';
    this.customCardFileName = '';
    this.customCardBackFileName = '';
    this.showCustom = false;
    this.showCustomBack = false;
    this.hideBackLogo = false;
    this.frontUploadCustomCard = '';
    this.backUploadCustomCard = '';
    this.customCardUrl = '';
    this.customCardUrlBack = '';
    this.showNFC = true;
    this.showLogo = true;
    this.showLogoFront = true;
    this.uploadApprove = false;
    this.passData = true;
    this.excelData = [];
    this.quantity = 1;
    this.showBackQR = false;
    this.frontLogo = '';
    this.backLogo = '';
    this.excelName = '';
    this.personalCards = [{}]
    this.OrderForm.controls['quantity'].setValue('1');
    this.totalprice = 0;
    this.showFrontQRPersonal = false;
    this.showBackQRPersonal = false;

    var obj = {
      "cardType": this.OrderForm.controls['card'].value
    }

    this.ServicesService.GetImpersonalCards(ApiUrl.impersonalProducts, obj).subscribe({
      next: (res: any) => {
        this.spinner.hide();
        // console.log(res);
        if (res?.data[0]?.cardType == 3) {
          this.showQuantity = true;
        } else {
          this.showQuantity = false;
        }
        this.cardTypeOptions = res.data;
        this.discountPrice = this.cardTypeOptions.discountPrice
      }, error: (err: any) => {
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

  getlist() {
    this.ServicesService.GetListofOwners(ApiUrl.companyOwners).subscribe({
      next: (res: any) => {
        // console.log(res)
        this.OwnersList = res.data;
        this.OwnersList.map((x: any) => {
          var name = x.firstName + " " + x.lastName + " (" + x.email + ") ";
          var id = x._id;
          var email = x.email;
          // this.firstNameandLastName.push(name)
          this.firstNameandLastName = [...this.firstNameandLastName, name]
          this.arraysearch.push({ name: name, id: id, email: email })
        })

      }, error: (err: any) => {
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

  getShippingPrice() {
    this.ServicesService.GetShippingPage(ApiUrl.getShippingCharges).subscribe({
      next: (res: any) => {
        this.shippingcharge = res?.data?.shippingCharges
        this.ShippingArray = res?.data?.shippingMethod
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
    }
    )
  }

  get f(): { [key: string]: AbstractControl } {
    return this.OrderForm.controls;
  }

  submit() {
    this.submitted = true;
    if (this.OrderForm.invalid) {
      for (const control of Object.keys(this.OrderForm.controls)) {
        this.OrderForm.controls[control].markAsTouched();
      }
      return;
    }
    this.checkValidPrice();

    // console.log(this.cardHolderEmail)
    if (this.showFrontQRPersonal && this.cardDetails.cardType == 3 && this.cardHolderEmail == undefined || this.cardHolderEmail?.length == 0) {
      this.toaster.error("Please fill card holder email")
      return
    }

    if (this.cardDetails.cardType == 4) {
      if (this.excelData.length == 0) {
        this.toaster.error("Please Upload Excel")
        return
      }
    }

    const formData: any = new FormData();

    var nfc: any;
    // get nfc 
    if (this.showNFC == true) {
      nfc = 1;
    } else if (this.showNFC == false) {
      nfc = 0;
    }

    // if show back qr is true then send 1 else 0 FOR PERSONAL (4) CARDS ONLY without custom card design
    if (this.showBackQR == true && this.cardDetails.cardType == 4 && !this.showCustomBack) {
      formData.append('backQr', 1);
    }
    else if (this.showBackQR == false && this.cardDetails.cardType == 4 && !this.showCustomBack) {
      formData.append('backQr', 0);
    }

    // if show back qr is true and FOR PERSONAL (4) CARDS ONLY WITH custom card design then send 1 else 0 with new keys
    if (this.showBackQRPersonal == true && this.cardDetails.cardType == 4 && this.showCustomBack) {
      formData.append('backQr', 1);
      formData.append('customQr', 1);
      formData.append('backQrMarginLeft', this.backQRMarginLeft);
      formData.append('backQrMarginTop', this.backQRMarginTop);
    }
    else if (this.showBackQRPersonal == false && this.cardDetails.cardType == 4 && this.showCustomBack) {
      formData.append('backQr', 0);
    }

    // if show back qr is true then send 1 else 0 FOR --- IMPERSONAL (3)--- CARDS ONLY
    // console.log(this.showBackQRPersonal)
    // console.log(this.cardDetails.cardType)
    if (this.showBackQRPersonal == true && this.cardDetails.cardType == 3) {
      formData.append('backQr', 0);
      // formData.append('customQr', 1);
      // formData.append('backQrMarginLeft', this.backQRMarginLeft);
      // formData.append('backQrMarginTop', this.backQRMarginTop);
    }
    else if (this.showBackQRPersonal == false && this.cardDetails.cardType == 3) {
      formData.append('backQr', 0);
    }

    if (this.showFrontQR == true && this.cardDetails.cardType == 4 && !this.showCustom) {
      formData.append('deleteQrCode', 1);
    }
    else if (this.showFrontQR == false && this.cardDetails.cardType == 4 && !this.showCustom) {
      formData.append('deleteQrCode', 0);
    }

    // if show Front qr is true and FOR PERSONAL (4) CARDS ONLY WITH custom card design then send 1 else 0 with new keys
    if (this.showFrontQRPersonal == true && this.cardDetails.cardType == 4 && this.showCustom) {
      formData.append('deleteQrCode', 1);
      formData.append('frontQrMarginLeft', this.frontQRMarginLeft);
      formData.append('frontQrMarginTop', this.frontQRMarginTop);
    }
    else if (this.showFrontQRPersonal == false && this.cardDetails.cardType == 4 && this.showCustom) {
      formData.append('deleteQrCode', 0);
    }

    // front logo
    if (this.frontLogo == undefined) {
      this.frontLogo = ''
    }

    // back logo
    if (this.backLogo == undefined) {
      this.backLogo = ''
    }
    var uploadFrontLogo: any;
    var uploadBackLogo: any;
    // check custom logo or default logo
    if (this.frontLogo.length == 0) {
      uploadFrontLogo = this.stagCardFrontLogoUrl;
    } else {
      uploadFrontLogo = this.frontLogo;
    }

    if (this.backLogo.length == 0) {
      uploadBackLogo = this.stagCardBackLogoUrl;
    } else {
      uploadBackLogo = this.backLogo;

    }

    // if card back logo is deleted
    if (this.showLogo == false) {
      formData.append('deleteBackLogo', 0);
      formData.append('backUploadLogo', 2); // static logo send 2
    }
    // if card back logo is NOT deleted
    else if (this.showLogo == true) {
      formData.append('deleteBackLogo', 1);
      formData.append('backLogo', uploadBackLogo);
      // if static logo then 2 else 1
      if (this.backStaticLogo == true) {
        formData.append('backUploadLogo', 2); // static
      } else {
        formData.append('backUploadLogo', 1); // custom logo send 1
      }
      formData.append('backLogoSize', this.logoSizeBack);
    }



    // console.log("back logo")
    // console.log(uploadBackLogo)

    // if front custom logo is present then send this key otherwise don't send 
    if (this.showClose == true) {
      formData.append('uploadLogo', uploadFrontLogo);
    }

    if (this.cardDetails.cardType == 3) {
      formData.append('cardId', this.cardtypeId);
      formData.append('nfcColor', this.nfcStaticColor);
      formData.append('frontColor', this.frontCardColor)
      formData.append('logoSize', this.logoSize);
      formData.append('deleteNfc', nfc);
      formData.append('backColor', this.backCardColor);
      formData.append('customCardDesign', this.frontUploadCustomCard);
      formData.append('backCardDesign', this.backUploadCustomCard);
      formData.append('deleteFrontLogo', 1);
      formData.append('type', 3);
    }
    else if (this.cardDetails.cardType == 4) {
      formData.append('cardId', this.cardtypeId);
      formData.append('nfcColor', this.nfcStaticColor);
      formData.append('frontColor', this.frontCardColor);
      formData.append('logoSize', this.logoSize);
      formData.append('deleteNfc', nfc);
      formData.append('backColor', this.backCardColor);
      formData.append('data', JSON.stringify(this.excelData));
      formData.append('customCardDesign', this.frontUploadCustomCard);
      formData.append('backCardDesign', this.backUploadCustomCard);
      formData.append('deleteFrontLogo', 1);
      formData.append('type', 4);
    }
    formData.append('fontStyle', this.selectedFont);
    formData.append('userId', this.ownerid);
    formData.append('country', this.OrderForm.value['country']);
    formData.append('name', this.OrderForm.value['yourName']);
    formData.append('company', this.OrderForm.value['company']);
    formData.append('address', this.OrderForm.value['address']);
    formData.append('apartment', this.OrderForm.value['apartment']);
    formData.append('city', this.OrderForm.value['city']);
    formData.append('postalCode', this.OrderForm.value['postalCode']);
    formData.append('vatNumber', this.OrderForm.value['VAT']);
    formData.append('shippingCharges', +this.OrderForm.value['price']);
    formData.append('quantity', this.OrderForm.value['quantity'] == undefined || this.OrderForm.value['quantity'] == null || this.OrderForm.value['quantity'] == 0 ? 1 : this.OrderForm.value['quantity']);
    formData.append('totalPrice', this.totalprice);
    formData.append('email', this.OrderForm.value['email']);
    formData.append('cardHolderEmail', this.email);
    formData.append('shippingMethod', this.OrderForm.value['ShippingMethod']);
    formData.append('currency', this.currency);
    // console.log(Object.fromEntries(formData))

    // custom logo directions
    formData.append('frontCustomLogoMarginLeft', this.frontMarginLeft);
    formData.append('frontCustomLogoMarginTop', this.frontMarginTop);
    formData.append('frontCustomLogoMarginRight', this.frontMarginRight);
    formData.append('frontCustomLogoMarginBottom', this.frontMarginBottom);
    formData.append('backCustomLogoBottom', this.backBottom);
    formData.append('backCustomLogoRight', this.backRight);

    // light dark logo front and back side
    formData.append('LDLogo', this.frontlogoShadeType);
    formData.append('backLDLogo', this.backlogoShadeType);

    // if custom logo is not sending and want to show light and dark logo then
    //  send this uploadLogo and backUploadLogo
    if (this.showClose == false) {
      formData.append('uploadLogo', undefined);
    }
    // if (!this.showBackClose) {
    //   formData.append('backUploadLogo', this.backlogoShadeType);
    // }
    // console.log(Object.fromEntries(formData));

    this.spinner.show()
    this.ServicesService.OrderPlace(ApiUrl.createOrder, formData).subscribe({
      next: (res: any) => {
        // console.log(res)
        this.toaster.success(res.message)
        this.spinner.hide();
        this.router.navigateByUrl('/dashboard/orders')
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

  checkValidPrice() {
    var price = this.OrderForm.controls['price'].value;
    if (price < 0) {
      this.OrderForm.controls['price'].setValue('0');
    }
    // else if(price == null){
    //   this.OrderForm.controls['price'].setValue('0');
    // }
  }

  // order card
  CheckPosition(i: number, item: string, data: any) {
    let pos
    let classes = ['leftPosition', 'centerPosition', 'rightPosition']
    if (i == 1) {
      pos = ['topLeft', 'topCenter', 'topRight']
    } else if (i == 2) {
      pos = ['midLeft', 'midCenter', 'midRight']
    }
    else if (i == 3) {
      pos = ['bottomLeft', 'bottomCenter', 'bottomRight']
    }
    let itempos: any = pos?.indexOf(data[item])
    if (itempos >= 0) return classes[itempos]
    else return ''
  }

  CheckPositionLogo(i: number, item: string, data: any) {
    let pos
    let classes = ['leftPosition', 'centerPositionlogo', 'rightPosition']
    if (i == 1) {
      pos = ['topLeft', 'topCenter', 'topRight']
    } else if (i == 2) {
      pos = ['midLeft', 'midCenter', 'midRight']
    }
    else if (i == 3) {
      if (data.logoPosition == 'bottomRight') {
        // console.log(data.logoPosition)
        this.logoPos = true;
      } else if (data.logoPosition == 'bottomLeft') {
        // console.log(data.logoPosition)
        this.logoPos2 = true;
      }
      pos = ['bottomLeft', 'bottomCenter', 'bottomRight']
    }
    let itempos: any = pos?.indexOf(data[item])
    if (itempos >= 0) return classes[itempos]
    else return ''
  }

  getOuterClass(i: number) {
    if (i > 1) return 'linehgt'
    else return ''
  }

  // Image Preview
  onSelectFile(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.frontLogo = event.target.files[0];
      this.frontStaticLogo = false;
      var reader = new FileReader();
      var extension = event.target.files[0].name.split('.').pop()
      if (extension == 'PNG' || extension == 'png') {
        reader.readAsDataURL(event.target.files[0]); // read file as data url

        reader.onload = (event: any) => { // called once readAsDataURL is completed
          this.customLogo = event.target.result;
          this.showClose = true;
          this.logoSize = '50px';
          this.logoSize3 = '50px';
          this.logoSize4 = "auto";
          // console.log(this.showClose)
        }
      } else {
        this.toaster.error("Only PNG file is required")
        return
      }

    }
  }

  onSelectFile2(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.backLogo = event.target.files[0];
      this.backStaticLogo = false;
      var reader = new FileReader();
      var extension = event.target.files[0].name.split('.').pop()
      if (extension == 'PNG' || extension == 'png') {
        reader.readAsDataURL(event.target.files[0]); // read file as data url

        reader.onload = (event: any) => { // called once readAsDataURL is completed
          this.customLogoBack = event.target.result;
          this.showBackClose = true;
          this.logoSizeBack = '50px';
          this.logoSize5 = '50px';
          this.logoSize6 = 'auto';
        }
      } else {
        this.toaster.error("Only PNG file is required")
        return
      }

    }
  }

  removeLogo() {
    this.frontStaticLogo = true;
    this.showClose = false;
    this.customLogo = ''

    // reset margin
    this.frontMarginLeft = '0px';
    this.frontMarginTop = '0px';
    this.frontMarginRight = '0px';
    this.frontMarginBottom = '0px';

    if (!this.showClose) {
      this.logoSize = 100;
      this.resizeLogo(this.logoSize);
    } else {
      this.logoSize = 100;
      this.logoSize3 = 50 + "px";
      this.logoSize4 = "auto";
    }
  }

  removeBackLogo() {
    this.backStaticLogo = true;
    this.showBackClose = false;
    this.customLogoBack = ''

    // reset margin
    this.backRight = '0px';
    this.backBottom = '0px';

    if (!this.showBackClose) {
      this.logoSizeBack = 100;
      this.resizeBackLogo(this.logoSizeBack);
    } else {
      this.logoSizeBack = 100;
      this.logoSize5 = 50 + "px";
      this.logoSize6 = 40 + "px";
    }
  }

  resizeLogo(size: any) {
    if (!this.showClose) {
      this.logoSize = size + "px";
    } else if (this.showClose) {
      var width = size
      this.logoSize = size + "px";
      this.logoSize3 = width + "px";
      this.logoSize4 = "auto";
    }
  }

  resizeBackLogo(size: any) {
    if (!this.showBackClose) {
      this.logoSizeBack = size + "px";
    } else if (this.showBackClose) {
      var width = size
      this.logoSizeBack = size + "px";
      this.logoSize5 = width + "px";
      this.logoSize6 = "auto";
    }
  }

  flipCard(index: any) {
    this.side = index;
  }

  uploadCustomCard(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.frontUploadCustomCard = event.target.files[0];
      // console.log(this.frontUploadCustomCard)
      var reader = new FileReader();
      this.customCardFileName = event.target.files[0].name;
      reader.readAsDataURL(event.target.files[0]); // read file as data url

      reader.onload = (event: any) => { // called once readAsDataURL is completed
        this.customCardUrl = event.target.result;
        this.showCustom = true;
      }
    }
  }

  uploadCustomCardBack(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.backUploadCustomCard = event.target.files[0];
      // console.log(this.frontUploadCustomCard)
      var reader = new FileReader();
      this.customCardBackFileName = event.target.files[0].name;
      reader.readAsDataURL(event.target.files[0]); // read file as data url

      reader.onload = (event: any) => { // called once readAsDataURL is completed
        this.customCardUrlBack = event.target.result;
        this.showCustomBack = true;
      }
    }
  }

  removeCustomCard() {
    this.customCardFileName = '';
    this.frontUploadCustomCard = '';
    this.customCardUrl = '';
    this.showCustom = false;
    this.showBackQR = false;
    this.deleteFrontQrPersonal();
  }

  removeCustomCard2() {
    this.customCardBackFileName = '';
    this.backUploadCustomCard = '';
    this.customCardUrlBack = '';
    this.showCustomBack = false;
    this.deleteBackQrPersonal();
  }

  toggleNFC() {
    this.showNFC = !this.showNFC;
  }

  toggleLogo() {
    this.showLogo = !this.showLogo;
  }

  downloadDummyFile() {
    this.excelService.exportAsExcelFile(this.workbookData, "Sample");
  }

  data1 = [
    {
      name: "Sample", //sheet1 with name data1
      values: [
        { header: "Name", value: "" },
        { header: "Email", value: '' },
        { header: "Role", value: [{ name: "User" }, { name: "Manager" }] },
      ]
    }
  ];

  workbookData = this.transform(this.data1)

  transform(data: { name: any; values: any; }[]) {
    const noOfRowaToGenerate = 1000;
    return data.map(({ name, values }) => {
      const headers = values.reduce((prev: any, next: { header: any; value: { name: any; }[]; }) =>
      ({
        ...prev, [next.header]: Array.isArray
          (next.value) ? next.value.map(({ name }) => name) : next.value
      }), {})
      return {
        workSheet: name,
        rows: Array(noOfRowaToGenerate).fill(headers)
      }
    })
  }

  // check if file is selected or not
  checkUpload() {
    if (this.uploadApprove == false) {
      this.toaster.error("Please Select File")
    } else {
      this.toaster.success("Excel uploaded Successfully")
      // this.buyCard();
    }
  }
  // upload excel
  addFile(ev: any) {
    this.excelName = ''
    let workBook: any;
    let jsonData: any;
    const reader = new FileReader();
    const file = ev.target.files[0];

    // console.log(file)
    reader.onload = (event) => {
      const data = reader.result;
      workBook = XLSX.read(data, { type: 'binary' });
      jsonData = workBook.SheetNames.reduce((initial: any, name: any) => {
        const sheet = workBook.Sheets[name];
        initial[name] = XLSX.utils.sheet_to_json(sheet);
        return initial;
      }, {});
      const dataString = JSON.stringify(jsonData);

      // console.log(jsonData.Sample)
      if (jsonData.Sample == undefined) {
        this.toaster.error('Please upload valid excel sheet or you can download dummy excel sheet from the link given below')
      }
      const requiredKeys = ['Name', 'Email', 'Role'];
      this.personalCards = []

      jsonData.Sample.map((arr: any) => {
        // console.log(arr)
        if (arr?.Name != undefined && arr?.Email != undefined && arr?.Role != undefined && arr?.Name?.trim().length != 0 && arr?.Email?.trim().length != 0 && arr?.Role?.trim().length != 0) {
          this.personalCards.push({
            name: arr?.Name,
            email: arr?.Email.trim().toLowerCase(),
            role: arr?.Role == 'User' ? 1 : 2
          })
        }

      })

      if (this.passData == false) {
        this.personalCards = []
        this.passData = true;
      }

      // if (this.personalCards.length == jsonData.Sample.length) {
      if (this.personalCards.length > 0) {
        this.excelName = ev.target.files[0].name;
        this.OrderForm.controls['excelName'].setValue(this.excelName);
        // console.log(this.excelName)
        this.excelData = {
          ['personalCards']: this.personalCards
        };
        this.quantity = this.personalCards.length;
        this.OrderForm.controls['quantity'].setValue(this.quantity)
        this.changetotalprice1(this.quantity)
        this.uploadApprove = true;
        // }
      } else {
        this.toaster.error('Please upload valid excel sheet or you can download dummy excel sheet from the link given below')
      }
    }

    reader.readAsBinaryString(file);

  }

  deleteFrontQr() {
    this.showFrontQR = false;
  }

  showFrontQrCode() {
    this.showFrontQR = true;
  }

  deleteBackQr() {
    this.showBackQR = false;
  }

  showBackQrCode() {
    this.showBackQR = true;
  }

  deleteFrontQrPersonal() {
    this.OrderForm.get('quantity')?.enable();
    this.showFrontQRPersonal = false;
  }

  deleteBackQrPersonal() {
    this.OrderForm.get('quantity')?.enable();
    this.showBackQRPersonal = false;
    this.showFrontQrCode();
  }

  showFrontQrCodePersonal() {
    this.OrderForm.get('quantity')?.disable();
    this.OrderForm.controls['quantity'].setValue(1);
    this.changetotalprice1(1)
    this.showFrontQRPersonal = true;
    this.showFrontQrCode();
    this.deleteBackQr();
  }

  showBackQrCodePersonal() {
    this.OrderForm.get('quantity')?.disable();
    this.OrderForm.controls['quantity'].setValue(1);
    this.changetotalprice1(1)
    this.showBackQRPersonal = true;
    this.deleteFrontQr();
  }

  changeCardColor(color: any) {
    if (this.side == 1) {
      if (color == 'dot1') {
        this.frontCardColor = '#2B2B2B'
      } else if (color == 'dot2') {
        this.frontCardColor = '#000000';
      } else if (color == 'dot3') {
        this.frontCardColor = '#FFFFFF';
      } else if (color == 'dot4') {
        this.frontCardColor = '#FF0000';
      } else if (color == 'dot5') {
        this.frontCardColor = '#D52263';
      }
    } else if (this.side == 2) {
      if (color == 'dot1') {
        this.backCardColor = '#2B2B2B'
      } else if (color == 'dot2') {
        this.backCardColor = '#000000';
      } else if (color == 'dot3') {
        this.backCardColor = '#FFFFFF';
      } else if (color == 'dot4') {
        this.backCardColor = '#FF0000';
      } else if (color == 'dot5') {
        this.backCardColor = '#D52263';
      }
    }
  }


  moveLeft(marginLeft: any) {
    if (this.side == 1) {
      this.frontMarginLeft = marginLeft + "px";
    } else if (this.side == 2) {
      this.backRight = marginLeft + "px";
    }
  }

  moveRight(marginRight: any) {
    if (this.side == 1) {
      this.frontMarginRight = marginRight + "px";
    } else if (this.side == 2) {
      this.backRight = marginRight + "px";
    }
  }

  moveTop(marginTop: any) {
    if (this.side == 1) {
      this.frontMarginTop = marginTop + "px";
    } else if (this.side == 2) {
      this.backBottom = marginTop + "px";
    }
  }

  moveBottom(marginBottom: any) {
    if (this.side == 1) {
      this.frontMarginBottom = marginBottom + "px";
    } else if (this.side == 2) {
      this.backBottom = marginBottom + "px";
    }
  }

  moveQRTop(marginTop: any) {
    if (this.side == 1) {
      this.frontQRMarginTop = marginTop + "px";
    } else if (this.side == 2) {
      this.backQRMarginTop = marginTop + "px";
    }
  }

  moveQRLeft(marginLeft: any) {
    if (this.side == 1) {
      this.frontQRMarginLeft = marginLeft + "px";
    } else if (this.side == 2) {
      this.backQRMarginLeft = marginLeft + "px";
    }
  }

  changeLogoColor(type: any) {
    if (this.side == 1) {
      this.frontlogoShadeType = type;
      if (type == 1) {
        this.stagCardFrontLogoUrl = "assets/images/buy now/stag.png";
        this.logoShade = true;
      } else if (type == 2) {
        this.stagCardFrontLogoUrl = "assets/images/buy now/stag 2.png";
        this.logoShade = false;
      }
    } else if (this.side == 2) {
      this.backlogoShadeType = type;
      if (type == 1) {
        this.stagCardBackLogoUrl = "assets/images/buy now/stag.png";
        this.logoShade1 = true;
      } else if (type == 2) {
        this.stagCardBackLogoUrl = "assets/images/buy now/stag 2.png";
        this.logoShade1 = false;
      }
      this.backLogo = this.stagCardBackLogoUrl;
    }
  }

  SelectCurrency(data: string) {
    this.currency = data;
    this.currencyName = data;
    // console.log(this.currency)
    this.OrderForm.controls['excelName'].setValue('');
    this.OrderForm.controls['cardType'].setValue('');
    this.getcards();
  }


  fontOptions: string[] = [
    'unset',
    'Roboto',
    'Open Sans',
    'Montserrat',
    'Lato',
    'Raleway',
    'Ubuntu',
    'Poppins',
    'Playfair Display',
    'Nunito',
    'Source Sans Pro',
    'Merriweather',
    'Oswald',
    'Roboto Condensed',
    'Quicksand',
    'Lora',
    'Titillium Web',
    'Hind',
    'Exo',
    'Roboto Slab',
    'Rubik',
    'Cabin',
    'PT Sans',
    'Muli',
    'cursive',
    'emoji',
    'fangsong',
    'fantasy',
    'initial',
    'math',
    'monospace',
    'revert',
    'sans-serif',
    'serif',
    'system-ui',
    'ui-serif',
  ];


  onFontSelectionChange(event: any): void {
    // console.log(event)
    // this.selectedFont = event.value;
    this.selectedFont = event;
    // $(".fontDFamily").css('font-family',this.selectedFont + ', sans-serif')
    // console.log(this.selectedFont)
  }

}
