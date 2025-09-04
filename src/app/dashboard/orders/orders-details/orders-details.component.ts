import { ChangeDetectorRef, Component, ComponentFactoryResolver, ElementRef, Input, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';
import { environment } from 'src/environments/environment';
import * as jspdf from 'jspdf';
import html2canvas from 'html2canvas';
import Swal from 'sweetalert2';
import * as htmlToImage from 'html-to-image';


import jsPDF from 'jspdf';
import * as pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts.js';
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;

import { MatDialog, MatDialogRef, MAT_DIALOG_DATA, } from '@angular/material/dialog';


var htmlToPdfmake = require("html-to-pdfmake");

import { OrderPdfComponent } from './order-pdf/order-pdf.component';

@Component({
  selector: 'app-orders-details',
  templateUrl: './orders-details.component.html',
  styleUrls: ['./orders-details.component.css']
})
export class OrdersDetailsComponent implements OnInit {

  constructor(
    private router: Router,
    private ServicesService: ServicesService,
    private toaster: ToastrService,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService,
    private _resolver: ComponentFactoryResolver,
    private _cd: ChangeDetectorRef,
    public matDialog: MatDialog,


  ) { }

  ngOnInit(): void {
    this.GetDetails();
  }
  @ViewChild("htmlData1", { read: ViewContainerRef, static: false })
  entry!: ViewContainerRef;


  model: any = {
    email: '', phoneNo: '', bio: '', city: '', shippingAddress: '', shippingName: '', vatNumber: '',
    quantity: '', company: '', shippingMethod: '', shippingAmount: '', couponType: '', couponCode: '',
    discount: ''
  }


  redirect() {
    this.router.navigateByUrl('/dashboard/orders')
  }

  status: any

  id: any;
  statuskey: any = 1
  UserOrderDetails: any;
  ProfileImage: any;
  FrontImage: any;
  BackImage: any;
  Name: any;
  Job: any;
  imgBaseUrl: string = environment.imgBaseUrl
  cardDesign: any
  cardDetails: any


  UserIdPresent: any
  emailtodispatch: any
  images: any
  personalCards: any
  nfcStatciColor = '#B5986B'
  NeverShown = false
  logoPos = false
  logoPos2 = false

  displayStyle = "none";
  namepopup: any;
  qrpathpopup: any;
  emailpopup: any;

  GetDetails() {
    this.route.params.subscribe((res: any) => {
      this.id = res.id;
    });
    this.spinner.show();
    this.ServicesService.GetOrderbyId(ApiUrl.ordersById, this.id).subscribe({
      next: (res: any) => {
        // console.log(res)
        this.UserOrderDetails = res.data[0];
        // UserOrderDetails.cardDetails.backQrMarginLeft
        this.idTosend = this.UserOrderDetails._id
        if (this.UserOrderDetails.user) {
          this.UserIdPresent = true
          this.model.email = this.UserOrderDetails.user.email;
          this.model.phoneNo = this.UserOrderDetails.user.phoneNumber;
          this.model.bio = this.UserOrderDetails.user.bio;
          this.model.city = this.UserOrderDetails.user.city;
          this.ProfileImage = this.UserOrderDetails.user.profileImage ? this.imgBaseUrl + this.UserOrderDetails.user.profileImage : '';

          if (this.UserOrderDetails.shippingAddress.apartment.length > 0) {
            this.model.shippingAddress = this.UserOrderDetails.shippingAddress.address + ',' + this.UserOrderDetails.shippingAddress.apartment + ',' +
              this.UserOrderDetails.shippingAddress.city + ',' + this.UserOrderDetails.shippingAddress.country + ',' +
              this.UserOrderDetails.shippingAddress.postalCode;
          } else if (this.UserOrderDetails.shippingAddress.apartment.length == 0) {
            this.model.shippingAddress = this.UserOrderDetails.shippingAddress.address + ',' +
              this.UserOrderDetails.shippingAddress.city + ',' + this.UserOrderDetails.shippingAddress.country + ',' +
              this.UserOrderDetails.shippingAddress.postalCode;
          }
          this.model.shippingName = this.UserOrderDetails.shippingAddress.name;
          this.model.vatNumber = this.UserOrderDetails.shippingAddress.vatNumber
          this.model.company = this.UserOrderDetails.shippingAddress.company;
          this.statuskey = this.UserOrderDetails.orderStatus;
          if (this.UserOrderDetails.quantity) {
            this.model.quantity = this.UserOrderDetails.quantity;
          } else {
            this.model.quantity = 1
          }
          if (this.UserOrderDetails.cardDesign) {
            this.cardDesign = this.UserOrderDetails.cardDesign
            // console.log(this.cardDesign.backLogoSize)
          }
          this.cardDetails = this.UserOrderDetails.cardDetails
          this.emailtodispatch = this.UserOrderDetails.shippingAddress.email
          this.personalCards = this.UserOrderDetails.personalCards
          this.model.shippingMethod = this.UserOrderDetails.shippingAddress.shippingMethod
          this.model.shippingAmount = this.UserOrderDetails.shippingCharges
          this.model.couponType = this.UserOrderDetails.couponType
          this.model.couponCode = this.UserOrderDetails.couponCode
          this.model.discount = this.UserOrderDetails.discount


          this.Name = this.UserOrderDetails.user.firstName + ' ' + this.UserOrderDetails.user.lastName
          this.Job = this.UserOrderDetails.user.jobPosition

        } else
          this.UserIdPresent = false
        if (this.UserOrderDetails.cardDesign) {
          this.cardDesign = this.UserOrderDetails.cardDesign
        }
        this.cardDetails = this.UserOrderDetails.cardDetails
        if (this.UserOrderDetails.shippingAddress.apartment.length > 0) {
          this.model.shippingAddress = this.UserOrderDetails.shippingAddress.address + ',' + this.UserOrderDetails.shippingAddress.apartment + ',' +
            this.UserOrderDetails.shippingAddress.city + ',' + this.UserOrderDetails.shippingAddress.country + ',' +
            this.UserOrderDetails.shippingAddress.postalCode;
        } else if (this.UserOrderDetails.shippingAddress.apartment.length == 0) {
          this.model.shippingAddress = this.UserOrderDetails.shippingAddress.address + ',' +
            this.UserOrderDetails.shippingAddress.city + ',' + this.UserOrderDetails.shippingAddress.country + ',' +
            this.UserOrderDetails.shippingAddress.postalCode;
        }
        this.model.shippingName = this.UserOrderDetails.shippingAddress.name;
        this.model.company = this.UserOrderDetails.shippingAddress.company
        this.model.vatNumber = this.UserOrderDetails.shippingAddress.vatNumber
        if (this.UserOrderDetails.quantity) {
          this.model.quantity = this.UserOrderDetails.quantity
        } else {
          this.model.quantity = 1
        }
        this.model.shippingMethod = this.UserOrderDetails.shippingAddress.shippingMethod
        this.personalCards = this.UserOrderDetails.personalCards
        this.emailtodispatch = this.UserOrderDetails.cardHolderEmail
        this.statuskey = this.UserOrderDetails.orderStatus
        this.model.shippingAmount = this.UserOrderDetails.shippingCharges
        this.model.couponType = this.UserOrderDetails.couponType
        this.model.couponCode = this.UserOrderDetails.couponCode
        this.model.discount = this.UserOrderDetails.discount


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

  openModal(personalid: any) {
    var obj = {
      userdata: this.UserOrderDetails,
      personalid: personalid
    }

    const modalDialog = this.matDialog.open(OrderPdfComponent, {
      data: obj,
      id: "order-component",
      height: '254mm',
      width: '297mm',

    });
  }


  Submit(val: any) {
    var obj = {
      orderStatus: val,
      email: this.emailtodispatch
    }
    // console.log(obj)
    this.ServicesService.EditOrderReq(ApiUrl.orderDispatchStatus, this.id, obj).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this.toaster.success('Dispatched Successfully.');
        } else {
          this.toaster.info(res.message);
        }
        this.router.navigateByUrl('/dashboard/orders');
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

  CheckPosition1(i: number, item: string, data: any) {
    let pos
    let classes = ['leftPosition1', 'centerPosition', 'rightPosition']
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

  CheckPositionuploadLogo(i: number, item: string, data: any) {
    let pos
    let classes = ['leftPosition', 'centerPositionuploadlogo', 'rightPosition']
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
  CheckPositionQr(i: number, item: string, data: any) {
    let pos
    let classes = ['leftPosition', 'centerQr', 'rightPosition']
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

  getOuterClass(i: number) {
    if (i > 1) return 'linehgt'
    else return ''
  }


  @ViewChild('htmlData') htmlData!: ElementRef;


  idTosend: any

  ResendOtp() {
    var obj: any
    this.ServicesService.ResendActiveOtp(ApiUrl.resendOtp, this.idTosend, obj).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this.toaster.success(res.message);
        } else {
          this.toaster.info(res.message);
        }
        this.router.navigateByUrl('/dashboard/orders');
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


  confirmDispatch(data: any) {
    Swal.fire({
      title: 'Are you sure want to Dispatch this Order?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, Dispatch it!',
      cancelButtonText: 'No',
      confirmButtonColor: '#000000',
    }).then((result) => {
      if (result.value) {
        this.Submit(data);
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        return;
      }
    });
  }

  openPopup(data: any) {
    if (this.personalCards != undefined && this.personalCards.length > 0) {
      this.namepopup = this.personalCards.find((item: any) => item._id == data).name;
      this.qrpathpopup = this.personalCards.find((item: any) => item._id == data).qrPath;
      this.emailpopup = this.personalCards.find((item: any) => item._id == data).email;
      this.displayStyle = "block";
    } else {
      this.displayStyle = "block";
    }
  }

  closePopup() {
    this.displayStyle = "none";
  }

  createComponent() {
    this.entry.clear();
    const factory = this._resolver.resolveComponentFactory(OrderPdfComponent);
    return this.entry.createComponent(factory);
  }


}


