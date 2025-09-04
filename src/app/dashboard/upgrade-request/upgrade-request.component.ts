import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';

@Component({
  selector: 'app-upgrade-request',
  templateUrl: './upgrade-request.component.html',
  styleUrls: ['./upgrade-request.component.css'],
})
export class UpgradeRequestComponent implements OnInit {

  toCheckStatus = true;
  UpReq: any;
  page: any = 1
  total: number = 0;
  pageSize = 10;
  selectedPage: any;
  selectedHero: any = [];
  InitialPage: number = 1;
  count: number = 20;
  InitialcardType: any = "55";
  message: any;
  cardType: any;
  select: any = [];
  timeout: any = 0;
  SearchInput: any = '';

  constructor(
    private router: Router,
    private toaster: ToastrService,
    private serviceServices: ServicesService,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {
    localStorage.removeItem('cardType');

    // const Number: any = localStorage.getItem('page');
    const cardType: any = localStorage.getItem('cardType');
    this.GetAllUpReq(this.page, this.cardType, this.SearchInput);

  }

  ToEdit(id: any) {
    this.router.navigate(['../upgrade-request', id], { relativeTo: this.route, })
  }

  GetAllUpReq(pageno: any, type: any, word: any) {
    if (word != null || word != undefined) {
      word = word.trim()
    }
    else if (word == undefined || word == null) {
      word = ""
    }
    if (type == 0) {
      type = ''
    } else if (type == undefined) {
      type = ''
    } else if (type == 1 || type == 2 || type == 3) {
      type = +type
    }
    var obj = {
      page: +pageno,
      // status: typeof(type) == 'string'?type:+type,
      status: typeof (type) == 'string' ? type : +type,
      text: word
    }
    // console.log(obj);
    this.spinner.show();
    this.serviceServices.GetUpgradeRequests(ApiUrl.companyRequests, obj).subscribe({
      next: (res: any) => {
        // console.log(res);
        this.UpReq = res.data;
        this.total = res.totalRequests;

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
    });
  }

  pageChanged(event: any) {
    this.page = event;
    this.selectedPage = event;
    // localStorage.setItem('page', event);
    // localStorage.setItem('SearchInput', this.SearchInput);

    const type: any = localStorage.getItem('cardType');
    const SearchInput: any = localStorage.getItem('SearchInput');

    if (type == null) {
      var empty: any
      this.GetAllUpReq(this.page, empty, this.SearchInput);
    } else if (type != null) {
      this.GetAllUpReq(this.page, type, this.SearchInput);

    }
  }

  Searching(Data: any) {
    localStorage.setItem('cardType', Data);

    // var SearchInput: any = localStorage.getItem('SearchInput');

    if (Data.length == 0) {
      this.cardType = "";
      // console.log(this.cardType)
      this.GetAllUpReq(this.page, this.cardType, this.SearchInput);
    }
    else if (this.cardType == Data) {
      // localStorage.setItem('page', '1');
      this.cardType = Data;
      this.GetAllUpReq(this.page, Data, this.SearchInput);
    }
    else if (this.cardType != Data) {
      // localStorage.setItem('page', '1');
      this.cardType = Data;
      this.page = 1
      this.GetAllUpReq(this.page, Data, this.SearchInput);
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
      this.page = 1
      var empty: any

      this.GetAllUpReq(this.InitialPage, empty, this.SearchInput);
    } else if (this.SearchInput.length <= 0) {

      this.GetAllUpReq(this.page, this.cardType, this.SearchInput);

    }
  }

  ngOnDestroy() {
    localStorage.removeItem('page');
    localStorage.removeItem('SearchInput');
    localStorage.removeItem('cardType');
  }
}
