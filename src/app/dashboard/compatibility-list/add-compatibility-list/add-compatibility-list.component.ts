import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ServicesService } from 'src/app/shared/services/services.service';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { delay, filter, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-add-compatibility-list',
  templateUrl: './add-compatibility-list.component.html',
  styleUrls: ['./add-compatibility-list.component.css']
})
export class AddCompatibilityListComponent implements OnInit {

  constructor(private router: Router, private toaster: ToastrService,
    private ServicesService: ServicesService, private route: ActivatedRoute,
    private spinner: NgxSpinnerService) { }


  CompatibilityForm!: FormGroup;
  @ViewChild('dtype') dtype!: ElementRef;
  @ViewChild('dtype1') dtype1!: ElementRef;

  ngOnInit(): void {
    this.CompatibilityForm = new FormGroup({
      deviceName: new FormControl('', [Validators.required]),
    });
    this.route.params.subscribe((res: any) => {
      this.id = res.id;
    });
    this.getCompatibilityDetails();
  }


  get f(): { [key: string]: AbstractControl } {
    return this.CompatibilityForm.controls;
  }

  redirect() {
    this.router.navigateByUrl('/dashboard/compatibility-List')
  }


  id: any
  ArrayToShow: any
  obj1: any
  EditedPage = false
  submitted = false;
  deviceName: any
  dataTypes: any = []
  deviceType: any
  obj: any
  SendingArray: any = []
  Editing = false;
  UpdateArray: any = []


  getCompatibilityDetails() {
    if (this.id != null && this.id != undefined) {
      this.Editing = true
      this.spinner.show();
      this.ServicesService.getReqWithId(ApiUrl.compatibilityById, this.id).subscribe({
        next: (res: any) => {
          this.ArrayToShow = res.data;
          this.dataTypes = res.data.deviceType;
          this.CompatibilityForm = new FormGroup({
            deviceName: new FormControl(this.ArrayToShow.deviceName, [Validators.required]),
          });
          this.EditedPage = true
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
      }
      )
    }
  }


  onSubmit() {
    this.submitted = true;
    if (this.CompatibilityForm.invalid) {
      for (const control of Object.keys(this.CompatibilityForm.controls)) {
        this.CompatibilityForm.controls[control].markAsTouched();
      }
      return;
    }
    if (this.id == undefined) {
      this.dataTypes.filter((res: any) => {
        res == res.trim();
        if (res.length > 0) {
          this.SendingArray.push(res);
        }
      });
      var deviceName = this.CompatibilityForm.value['deviceName'];
      deviceName = deviceName.trim();

      // checking that sending array dosn't contains in space 
      const index = this.SendingArray.indexOf(' ');
      if (index > -1) { // only splice array when item is found
        this.SendingArray.splice(index, 1); // 2nd parameter means remove one item only
      }

      var obj = {
        deviceName: deviceName,
        deviceType: this.SendingArray
      }

      if (this.SendingArray.length <= 0) {
        this.toaster.error("Device Type required ");
        return
      }
      this.spinner.show();
      this.ServicesService.postRequest(ApiUrl.addCompatibility, obj).subscribe({
        next: (res: any) => {
          this.spinner.hide();
          this.toaster.success(res.message);
          this.router.navigateByUrl('/dashboard/compatibility-List')
        },
        error: (err: any) => {
          this.spinner.hide();
          if (err.error) {
            var errorMessage = err.error.message;
            this.toaster.error(errorMessage);
            return
          } else {
            var messages1 = err;
            if (messages1.status == 404) {
              this.toaster.error('HttpErrorResponse 404 Page Not Found');
              return
            }
            if (messages1.status == !404) {
              this.toaster.error('Unknown Error');
              return
            }
          }
        }
      });
    } else if (this.id != undefined) {
      this.dataTypes.filter((res: any) => {
        res == res.trim();
        if (res.length > 0) {
          this.UpdateArray.push(res);
        }
      });
      var deviceName = this.CompatibilityForm.value['deviceName'];
      deviceName = deviceName.trim();
      var obj1 = {
        deviceName: deviceName,
        deviceType: this.UpdateArray
      }
      if (this.UpdateArray.length <= 0) {
        this.toaster.error("Device Type required ");
        return
      }
      this.spinner.show();
      this.ServicesService.UpdateCompatibility(ApiUrl.updateById, this.id, obj1).subscribe({
        next: (res: any) => {
          this.toaster.success(res.message);
          this.router.navigateByUrl('/dashboard/compatibility-List')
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
      });
    }
  }




  onAdd(event: any) {
    var deviceName = this.CompatibilityForm.value['deviceName'];
    deviceName = deviceName.trim();
    var Index = this.dataTypes.indexOf(' ');
    if (deviceName == "") {
      this.toaster.warning("Device Name is required");
    } else if (Index.length != 1) {
      this.dataTypes.push(' ');
      return;
    }
  }


  addDeviceType(val: any, id: any, data: any) {
    var value = val.trim()
    const index = this.dataTypes.indexOf(data);
    if (index !== -1) {
      this.dataTypes[index] = value;
    }
    var Index = this.dataTypes.indexOf(' ');
    if (Index !== -1) {
      this.dataTypes.splice(Index, 1);
    }
    var Index = this.dataTypes.indexOf('');
    if (Index !== -1) {
      this.dataTypes.splice(Index, 1);
    }


  }


  OnDelete(data: any) {
    const Index = this.dataTypes.indexOf(data);
    if (Index !== -1) {
      this.dataTypes.splice(Index, 1);
    }
    this.toaster.success('Deleted Successfully');
  }

  confirmDeleteBox(data: any) {
    Swal.fire({
      title: 'Are you sure want to remove this Device Type?',
      text: 'You will not be able to recover this file!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Remove it!',
      cancelButtonText: 'No, keep it',
      confirmButtonColor: '#000000',
    }).then((result) => {
      if (result.value) {
        this.OnDelete(data);
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        return
      }
    });
  }

  ngOnDestroy(): void {
    this.Editing = false
  }

}









