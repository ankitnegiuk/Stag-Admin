import { Component, Directive, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ServicesService } from 'src/app/shared/services/services.service';
import { ApiUrl } from '../../shared/services/apiUrl';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';


export interface userModel {
  userName: any;
  email: any;
  userRole: string;
  cardTypes: string;
}

export type SortColumn = keyof userModel | '';
export type SortDirection = 'asc' | 'desc' | '';
const rotate: { [key: string]: SortDirection } = {
  asc: 'desc',
  desc: '',
  '': 'asc',
};

export interface SortEvent {
  column: SortColumn;
  direction: SortDirection;
}

@Directive({
  selector: 'th[sortable]',
  standalone: true,
  host: {
    '[class.asc]': 'direction === "asc"',
    '[class.desc]': 'direction === "desc"',
    '(click)': 'rotate()',
  },
})
export class NgbdSortableHeader {
  @Input() sortable: SortColumn = '';
  @Input() direction: SortDirection = '';
  @Output() sort = new EventEmitter<SortEvent>();

  rotate() {
    this.direction = rotate[this.direction];
    this.sort.emit({ column: this.sortable, direction: this.direction });
  }
}



@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {

  timeout: any = 0
  status: any = '';
  typeSelected: any;
  page: any = 1
  total: number = 0;
  pageSize = 10;
  selectedPage: any;
  selectedHero: any = [];
  InitialPage: number = 1;
  dataSource: any = [];
  select: any = []
  cardtype1: any
  cardtype2: any
  cardtype3: any
  cardtype4: any
  arr: any = [];
  toCheckStatus = false;
  count: number = 20;
  SearchInput: any = ''

  constructor(private router: Router, private ServicesService: ServicesService
    , private spinner: NgxSpinnerService, private toaster: ToastrService,
    private route: ActivatedRoute,
  ) {
    this.typeSelected = 'ball-fussion';
  }

  ngOnInit(): void {
    localStorage.removeItem('status');
    this.GetUserData(this.InitialPage, this.status, this.SearchInput);
  }

  GetUserData(InitialPage: any, status: any, word: any) {

    if (word != null || word != undefined) {
      word = word.trim()
    }
    else if (word == undefined || word == null) {
      word = ""
    }


    var obj
    if (status == '3') {
      obj = {
        page: +InitialPage,
        status: '',
        otpRequest: 1,
        text: word
      };
    } else {
      obj = {
        page: +InitialPage,
        status: +status,
        otpRequest: '',
        text: word
      };
    }
    // console.log(obj)
    this.spinner.show();
    this.ServicesService.postRequest(ApiUrl.allUsers, obj).subscribe({
      next: (res: any) => {
        // console.log(res)
        this.dataSource = res.data;
        // console.log(this.dataSource)
        this.total = res.totalUsers;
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



  pageChanged(event: any) {
    this.page = event;
    this.selectedPage = event;
    const type: any = localStorage.getItem('status');
    const SearchInput: any = localStorage.getItem('SearchInput');

    if (type == null) {
      var empty: any
      this.GetUserData(this.page, empty, this.SearchInput);
    } else if (type != null) {
      this.GetUserData(this.page, type, this.SearchInput);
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
      this.GetUserData(this.InitialPage, this.status, this.SearchInput);
      this.page = 1
    } else if (this.SearchInput.length <= 0) {
      this.GetUserData(this.page, this.status, this.SearchInput);
    }
  }


  Searching(Data: any) {

    localStorage.setItem('status', Data);
    var SearchInput: any = localStorage.getItem('SearchInput');

    if (Data.length == 0) {
      this.status = "";
      this.GetUserData(this.page, this.status, this.SearchInput);
    }
    else if (this.status == Data) {
      // localStorage.setItem('page', '1');
      this.status = Data;
      this.GetUserData(this.page, Data, this.SearchInput);
    }
    else if (this.status != Data) {
      // localStorage.setItem('page', '1');
      this.status = Data;
      this.page = 1
      this.GetUserData(this.page, Data, this.SearchInput);
    }

  }

  confirmDeleteBox(id: any) {
    Swal.fire({
      title: 'Are you sure want to remove this Device Name Group?',
      text: 'You will not be able to recover this file!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, remove it!',
      cancelButtonText: 'No, keep it',
      confirmButtonColor: '#000000',
    }).then((result) => {
      if (result.value) {
        this.DeleteUsers(id);
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        return;
      }
    });
  }

  DeleteUsers(id: any) {
    this.spinner.show();
    this.ServicesService.deleteAllUsers(ApiUrl.deleteUser, id).subscribe((res: any) => {
      this.spinner.hide();
      this.toaster.success(res.message);
      this.GetUserData(this.page, this.status, this.SearchInput);
    });
  }




  onAction(id: any, status: any) {
    var obj = {
      status: status
    }
    this.ServicesService.PutReqWithIdAndData(ApiUrl.userStatus, id, obj).subscribe({
      next: (res: any) => {
        this.toaster.success(res.message)
        this.GetUserData(this.page, this.status, this.SearchInput);
      }, error: (err: any) => {
        var messages1 = err;
        if (messages1.status == 404) {
          this.toaster.error('HttpErrorResponse 404 Page Not Found');
        }
        if (messages1.status == !404) {
          this.toaster.error('Unknown Error');
        }
      }
    })
  }

  resendOtp(email: any, id: any) {

    var obj = {
      "email": email,
      "userId": id,
      "language": "en"
    }
    this.ServicesService.postRequest(ApiUrl.sendotp, obj).subscribe({
      next: (res: any) => {

        this.toaster.success(res.message)
        this.ngOnInit();
      }, error: (err: any) => {

      }
    })
  }


  redirect() {
    this.router.navigateByUrl('/dashboard/user-form')
  }

  openDetail(id: any) {
    id = id;
    this.router.navigate(['../user-form', id], { relativeTo: this.route, });
  }

  ngOnDestroy() {
    localStorage.removeItem('page');
    localStorage.removeItem('SearchInput');
    localStorage.removeItem('status');
  }

}