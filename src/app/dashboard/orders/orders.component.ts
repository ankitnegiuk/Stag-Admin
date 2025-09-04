import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {

  constructor(
    private router: Router,
    private toaster: ToastrService,
    private serviceServices: ServicesService,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService
  ) { }

  orderData: any;
  page: any = 1;
  total: number = 0;
  pageSize = 10;
  selectedPage: any;
  selectedHero: any = [];
  InitialPage: number = 1;
  count: number = 20;
  message: any;
  cardType: any;
  select: any = [];
  imgBaseUrl: string = environment.imgBaseUrl;
  nfcColor: any;
  frontColor: any;
  LDLogo: any;
  backColor: any;
  backLDLogo: any;
  uploadLogo: any;
  backLogo: any;
  customCardDesign: any;
  nfcStatciColor = '#B5986B';
  timeout: any = 0;
  SearchInput: any = '';

  ngOnInit(): void {
    localStorage.removeItem('cardType');
    const cardType: any = localStorage.getItem('cardType');
    this.GetOrders(this.page, this.cardType, this.SearchInput);

  }

  ToDetails(id: any) {
    this.router.navigate(['../orders-details', id], { relativeTo: this.route, })
  }

  GetOrders(pageno: any, type: any, word: any) {
    if (word != null || word != undefined) {
      word = word.trim()
    }
    else if (word == undefined || word == null) {
      word = ""
    }
    if (type == 0) {
      type = NaN
    } else if (type == undefined) {
      type = null
    }

    var obj = {
      page: +pageno,
      cardType: +type,
      text: word
    }

    this.spinner.show();
    this.serviceServices.GetOrderRequests(ApiUrl.allOrders, obj).subscribe({
      next: (res: any) => {

        this.orderData = res.data;
        this.total = res.totalOrders;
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

  Toadd() {
    this.router.navigateByUrl('/dashboard/add-orders')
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
      localStorage.setItem('SearchInput', this.SearchInput);
      this.page = 1
      var empty: any

      // const type: any = localStorage.getItem('cardType');
      this.GetOrders(this.InitialPage, this.cardType, this.SearchInput);
    } else if (this.SearchInput.length <= 0) {

      this.GetOrders(this.page, this.cardType, this.SearchInput);

    }
  }

  pageChanged(event: any) {
    this.page = event;
    this.selectedPage = event;

    const type: any = localStorage.getItem('cardType');
    const SearchInput: any = localStorage.getItem('SearchInput');

    if (type == null) {
      var empty: any
      this.GetOrders(this.page, empty, this.SearchInput);
    } else if (type != null) {
      this.GetOrders(this.page, type, this.SearchInput);

    }
  }

  Searching(Data: any) {
    localStorage.setItem('cardType', Data);

    var SearchInput: any = localStorage.getItem('SearchInput');

    if (Data.length == 0) {
      this.cardType = "";
      this.GetOrders(this.page, this.cardType, this.SearchInput);
    }
    else if (this.cardType == Data) {
      localStorage.setItem('page', '1');
      this.cardType = Data;
      this.GetOrders(this.page, Data, this.SearchInput);
    }
    else if (this.cardType != Data) {
      localStorage.setItem('page', '1');
      this.cardType = Data;
      this.page = 1
      this.GetOrders(this.page, Data, this.SearchInput);
    }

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
  getOuterClass(i: number) {
    if (i > 1) return 'linehgt'
    else return ''
  }

  CheckPositionuploadLogo(i: number, item: string, data: any) {
    let pos
    let classes = ['leftPosition', 'centerPositionlogo', 'rightPosition']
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

  confirmDeleteBox(id: any) {
    Swal.fire({
      title: 'Are you sure want to remove this Order from the list?',
      text: 'You will not be able to recover this file!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, remove it!',
      cancelButtonText: 'No, keep it',
      confirmButtonColor: '#000000',
    }).then((result) => {
      if (result.value) {
        this.DeleteOrder(id);
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        return;
      }
    });
  }

  DeleteOrder(id: any) {
    this.spinner.show();
    this.serviceServices.DeleteOrder(ApiUrl.deleteOrder, id).subscribe((res: any) => {
      this.spinner.hide();

      this.toaster.success(res.message);
      this.GetOrders(this.page, this.cardType, this.SearchInput);
    });
  }

  ngOnDestroy() {
    localStorage.removeItem('page');
    localStorage.removeItem('SearchInput');
    localStorage.removeItem('cardType');

  }

}
