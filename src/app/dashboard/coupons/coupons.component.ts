import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-coupons',
  templateUrl: './coupons.component.html',
  styleUrls: ['./coupons.component.css']
})
export class CouponsComponent implements OnInit {

  couponData: any = []
  TableData: any
  message: any
  activeInactive: any = ''
  select: any
  showQR: boolean = true;
  namePosition: any;
  logoPosition: any;
  QRPosition: any;
  page: any = 1
  total: number = 0;
  pageSize = 10;
  selectedPage: any;
  selectedHero: any = [];
  InitialPage: number = 1;
  count: number = 20;
  word: any
  nfcStatciColor = '#B5986B'
  SearchInput: any = '';
  timeout: any = 0;
  couponType: any = ""
  anything: any = ''

  constructor(
    private router: Router, private toaster: ToastrService, private serviceServices: ServicesService,
    private route: ActivatedRoute, private spinner: NgxSpinnerService


  ) { }

  ngOnInit(): void {
    localStorage.removeItem('activeInactive');
    this.getCouponsData(this.page, this.activeInactive, this.SearchInput, this.couponType);
  }

  redirect() {
    this.router.navigateByUrl('/dashboard/coupon-form')
  }

  getCouponsData(pageno: any, activeInactive: any, word: any, type: any) {

    if (word != null || word != undefined) {
      word = word.trim()
    }
    else if (word == undefined || word == null) {
      word = ""
    }
    if (activeInactive == 0) {
      activeInactive = ''
    } else if (activeInactive == undefined) {
      activeInactive = ''
    } else if (activeInactive == 1 || activeInactive == 2) {
      activeInactive = +activeInactive
    }
    // console.log(type);

    var obj = {
      page: +pageno,
      status: +activeInactive,
      text: word,
      type: type
    }
    // console.log(obj);

    this.spinner.show();
    this.serviceServices.postRequest(ApiUrl.getcoupon, obj).subscribe({
      next: (res: any) => {
        // console.log(res)
        this.couponData = res.data;
        this.total = res.totalCoupon;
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

  openDetail(id: any) {
    id = id;
    this.router.navigate(['../coupon-form', id], { relativeTo: this.route, });
  }

  pageChanged(event: any) {
    this.page = event;
    this.selectedPage = event;
    // localStorage.setItem('page', event);
    // localStorage.setItem('SearchInput', this.SearchInput);

    const type: any = localStorage.getItem('activeInactive');
    const SearchInput: any = localStorage.getItem('SearchInput');

    if (type == null) {
      var empty: any
      this.getCouponsData(this.page, empty, this.SearchInput, this.couponType);
    } else if (type != null) {
      this.getCouponsData(this.page, type, this.SearchInput, this.couponType);

    }
  }

  Searching(Data: any) {
    // console.log(Data)
    localStorage.setItem('activeInactive', Data);

    var SearchInput: any = localStorage.getItem('SearchInput');

    if (Data.length == 0) {
      this.activeInactive = "";
      this.getCouponsData(this.page, this.activeInactive, this.SearchInput, this.couponType);
    }
    else if (this.activeInactive == Data) {
      // localStorage.setItem('page', '1');
      this.activeInactive = Data;
      this.getCouponsData(this.page, Data, this.SearchInput, this.couponType);
    }
    else if (this.activeInactive != Data) {
      // localStorage.setItem('page', '1');
      this.activeInactive = Data;
      this.page = 1
      this.getCouponsData(this.page, Data, this.SearchInput, this.couponType);
    }

  }

  Searching1(Data: any) {
    localStorage.setItem('type', Data);

    if (Data.length == 0) {
      this.couponType = "";
      this.getCouponsData(this.page, this.activeInactive, this.SearchInput, this.couponType);
    }
    else if (this.couponType == Data) {
      this.couponType = Data;
      this.getCouponsData(this.page, this.activeInactive, this.SearchInput, this.couponType);
    }
    else if (this.couponType != Data) {
      this.couponType = Data;
      this.page = 1
      this.getCouponsData(this.page, this.activeInactive, this.SearchInput, this.couponType);
    }

  }

  onFilterKeySearch() {
    clearTimeout(this.timeout);
    var $this = this;
    this.timeout = setTimeout(function () {
      $this.inputChanged();
    }, 1000);
  }

  inputChanged() {
    if (this.SearchInput.length > 0) {
      // localStorage.setItem('SearchInput', this.SearchInput);
      // const type: any = localStorage.getItem('activeInactive');
      this.page = 1
      var empty: any

      this.getCouponsData(this.InitialPage, this.activeInactive, this.SearchInput, this.couponType);

    } else if (this.SearchInput.length <= 0) {

      this.getCouponsData(this.page, this.activeInactive, this.SearchInput, this.couponType);
    }

  }



  confirmDeleteBox(id: any, data: any) {
    Swal.fire({
      title: 'Are you sure want to remove this Coupon. ?',
      text: 'You will not be able to recover this file!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, remove it!',
      cancelButtonText: 'No, keep it',
      confirmButtonColor: '#000000',
    }).then((result) => {
      if (result.value) {
        this.DeleteFaq(id, data);
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        return;
      }
    });
  }

  DeleteFaq(id: any, data: any) {
    this.serviceServices.deleteFaq(ApiUrl.deletecoupon, id).subscribe((res: any) => {
      this.toaster.success(res.message);
      this.getCouponsData(this.InitialPage, this.activeInactive, this.SearchInput, this.couponType);
    });

  }

  ngOnDestroy() {
    localStorage.removeItem('page');
  }



}
