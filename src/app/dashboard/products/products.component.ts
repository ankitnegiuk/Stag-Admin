import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiUrl } from '../../shared/services/apiUrl';
import { ToastrService } from 'ngx-toastr';
import { ServicesService } from 'src/app/shared/services/services.service';
import { empty } from 'rxjs';
import { NgxSpinnerService } from 'ngx-spinner';
import { data } from 'jquery';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  @ViewChild('cardType') cardTypeTem!: ElementRef;
  ProductData: any = []
  TableData: any
  message: any
  cardType: any
  select: any = []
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

  constructor(
    private router: Router, private toaster: ToastrService, private serviceServices: ServicesService,
    private route: ActivatedRoute, private spinner: NgxSpinnerService


  ) { }

  ngOnInit(): void {
    localStorage.removeItem('cardType');
    this.getProductsData(this.page, this.cardType, this.SearchInput);
  }

  redirect() {
    this.router.navigateByUrl('/dashboard/product-form')
  }

  getProductsData(pageno: any, type: any, word: any) {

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
      cardType: +type,
      text: word
    }
    this.spinner.show();
    this.serviceServices.postRequest(ApiUrl.getProducts, obj).subscribe({
      next: (res: any) => {
        this.ProductData = res.data;
        this.total = res.totalProducts;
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
    this.router.navigate(['../product-form', id], { relativeTo: this.route, });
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
      this.getProductsData(this.page, empty, this.SearchInput);
    } else if (type != null) {
      this.getProductsData(this.page, type, this.SearchInput);

    }
  }

  Searching(Data: any) {
    localStorage.setItem('cardType', Data);

    var SearchInput: any = localStorage.getItem('SearchInput');

    if (Data.length == 0) {
      this.cardType = "";
      this.getProductsData(this.page, this.cardType, this.SearchInput);
    }
    else if (this.cardType == Data) {
      // localStorage.setItem('page', '1');
      this.cardType = Data;
      this.getProductsData(this.page, Data, this.SearchInput);
    }
    else if (this.cardType != Data) {
      // localStorage.setItem('page', '1');
      this.cardType = Data;
      this.page = 1
      this.getProductsData(this.page, Data, this.SearchInput);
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
      // const type: any = localStorage.getItem('cardType');
      this.page = 1
      var empty: any

      this.getProductsData(this.InitialPage, this.cardType, this.SearchInput);

    } else if (this.SearchInput.length <= 0) {

      this.getProductsData(this.page, this.cardType, this.SearchInput);
    }

  }

  ngOnDestroy() {
    localStorage.removeItem('page');
    localStorage.removeItem('SearchInput');
    localStorage.removeItem('cardType');

  }


}
