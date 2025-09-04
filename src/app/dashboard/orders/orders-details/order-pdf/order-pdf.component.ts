import {
  Component,
  ElementRef,
  Inject,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ServicesService } from 'src/app/shared/services/services.service';
import { environment } from 'src/environments/environment';
import * as jspdf from 'jspdf';
import html2canvas from 'html2canvas';
import Swal from 'sweetalert2';
import * as htmlToImage from 'html-to-image';

import jsPDF from 'jspdf';
import * as pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts.js';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;

var htmlToPdfmake = require('html-to-pdfmake');

import {
  MatDialogModule,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';

@Component({
  selector: 'app-order-pdf',
  templateUrl: './order-pdf.component.html',
  styleUrls: ['./order-pdf.component.css'],
})
export class OrderPdfComponent implements OnInit {
  constructor(
    public dialogRef: MatDialogRef<OrderPdfComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private router: Router,
    private ServicesService: ServicesService,
    private toaster: ToastrService,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {
    this.UserOrderDetails = this.data?.userdata;
    // console.log(this.UserOrderDetails)
    this.personalCards = this.UserOrderDetails?.personalCards;
    if (this.UserOrderDetails.cardDesign) {
      this.cardDesign = this.UserOrderDetails?.cardDesign;
    }
    this.cardDetails = this.UserOrderDetails?.cardDetails;

    if (this.UserOrderDetails.cardDesign) {
      this.NameTodownload = this.UserOrderDetails?.cardDesign?.yourName + '(' + this.UserOrderDetails?.orderNo + ')' + '.pdf';
      if (this.UserOrderDetails.cardDesign?.customCardDesign) {
        this.customCardDesign = this.UserOrderDetails?.cardDesign?.customCardDesign
      }
      if (this.UserOrderDetails.cardDesign.backCardDesign) {
        this.backCardDesign = this.UserOrderDetails?.cardDesign?.backCardDesign
      }
      if (!this.UserOrderDetails.cardDesign.yourName) {
        this.NameTodownload = this.UserOrderDetails?.shippingAddress?.name + '(' + this.UserOrderDetails?.orderNo + ')' + '.pdf';
      }
    } else if (!this.UserOrderDetails.cardDesign) {
      this.NameTodownload = this.UserOrderDetails?.shippingAddress?.name + '(' + this.UserOrderDetails?.orderNo + ')' + '.pdf';
    }


    this.openPopup(this.data?.personalid);
  }

  customCardDesign: any
  backCardDesign: any
  status: any;
  id: any;
  statuskey: any = 1;
  UserOrderDetails: any;
  Name: any;
  Job: any;
  imgBaseUrl: string = environment.imgBaseUrl;
  cardDesign: any;
  cardDetails: any;
  ProfileImage: any;
  UserIdPresent = true;
  emailtodispatch: any;
  images: any;
  personalCards: any;
  NeverShown = false;
  namepopup: any;
  qrpathpopup: any;
  emailpopup: any;
  model: any = {
    email: '',
    phoneNo: '',
    bio: '',
    city: '',
    shippingAddress: '',
    quantity: '',
    company: '',
  };
  nfcStatciColor = '#B5986B'
  NameTodownload: any;
  logoPos = false
  logoPos2 = false
  nfcPos = false

  CheckPosition(i: number, item: string, data: any) {
    let pos;
    let classes = ['leftPosition', 'centerPosition', 'rightPosition'];
    if (i == 1) {
      pos = ['topLeft', 'topCenter', 'topRight'];
    } else if (i == 2) {
      pos = ['midLeft', 'midCenter', 'midRight'];
    } else if (i == 3) {
      pos = ['bottomLeft', 'bottomCenter', 'bottomRight'];
    }
    let itempos: any = pos?.indexOf(data[item]);
    if (itempos >= 0) return classes[itempos];
    else return '';
  }

  CheckPosition1(i: number, item: string, data: any) {
    let pos;
    let classes = ['leftPosition1', 'centerPosition', 'rightPosition'];
    if (i == 1) {
      pos = ['topLeft', 'topCenter', 'topRight'];
    } else if (i == 2) {
      pos = ['midLeft', 'midCenter', 'midRight'];
    } else if (i == 3) {
      if (data.nfcPosition == 'bottomRight') {
        this.nfcPos = true;
      } else if (data.nfcPosition == 'bottomLeft') {
        this.nfcPos = true;
      }
      pos = ['bottomLeft', 'bottomCenter', 'bottomRight'];
    }
    let itempos: any = pos?.indexOf(data[item]);
    if (itempos >= 0) return classes[itempos];
    else return '';
  }

  CheckPosition2(i: number, item: string, data: any) {
    let pos;
    let classes = ['leftPosition2', 'centerPosition', 'rightPosition1'];
    if (i == 1) {
      pos = ['topLeft', 'topCenter', 'topRight'];
    } else if (i == 2) {
      pos = ['midLeft', 'midCenter', 'midRight'];
    } else if (i == 3) {
      pos = ['bottomLeft', 'bottomCenter', 'bottomRight'];
    }
    let itempos: any = pos?.indexOf(data[item]);
    if (itempos >= 0) return classes[itempos];
    else return '';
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
        this.logoPos = true;
      } else if (data.logoPosition == 'bottomLeft') {
        this.logoPos2 = true;
      }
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
    if (i > 1) return 'linehgt';
    else return '';
  }

  @ViewChild('htmlData2') htmlData2!: ElementRef;

  @ViewChild('htmlData3') htmlData3!: ElementRef;


  stag = 'STAG';
  pdfWidth: any
  pdfHeight: any

  public openPDF1(): void {
    this.spinner.show();
    let DATA: any = document.getElementById('htmlData2');

    const pdf = new jsPDF('l', 'mm', [86, 54]);

    html2canvas(DATA as any, { useCORS: true, scale: 4 }).then((canvas) => {
      let imgData = canvas.toDataURL('image/png', { quality: 1.0 });
      if (this.customCardDesign == undefined) {

        pdf.addImage(imgData, 'PNG', 0, 0, 86.5, 54.5);
        // pdf.addImage(imgData, 'PNG', -2, -1, 90, 56);

      } else {
        pdf.addImage(imgData, 'PNG', 0, 0, 86.5, 54.5);
        // pdf.addImage(imgData, 'PNG', -2, 0 , 90, 60);
      }
    });
    let DATA1: any = document.getElementById('htmlData3');

    if (this.NameTodownload == 'undefined.pdf') {
      this.NameTodownload = this.stag + (this.UserOrderDetails.orderNo) + '.pdf';
    }

    html2canvas(DATA1 as any, { useCORS: true, scale: 4 }).then((canvas1) => {
      const imgData1 = canvas1.toDataURL('image/png', { quality: 1.0 });
      setTimeout(() => {
        pdf.addPage([86, 54], 'l');
        if (this.backCardDesign == undefined) {
          pdf.addImage(imgData1, 'PNG', 0, 0, 86.5, 54.5);

          // pdf.addImage(imgData1, 'PNG', -2, -1, 90, 56);
        } else {

          pdf.addImage(imgData1, 'PNG', 0, 0, 86.5, 54.5);
          // pdf.addImage(imgData1, 'PNG', -2, 0, 90, 60);
        }
        pdf.save(this.NameTodownload);
        this.spinner.hide();
        this.dialogRef.close();
      }, 4000);
    });


  }


  openPopup(data: any) {
    // console.log(data)
    if (this.personalCards != undefined && this.personalCards.length > 0) {
      this.namepopup = this.personalCards.find(
        (item: any) => item._id == data
      ).name;
      this.qrpathpopup = this.personalCards.find(
        (item: any) => item._id == data
      ).qrPath;
      // console.log(this.qrpathpopup)
      this.emailpopup = this.personalCards.find(
        (item: any) => item._id == data
      ).email;
      this.NameTodownload = this.namepopup + '(' + this.UserOrderDetails.orderNo + ')' + '.pdf';
    }
  }


}
