import {
  Component,
  ElementRef,
  OnInit,
  ViewChild,
  AfterViewInit,
} from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';
import { ExcelService } from 'src/app/shared/excel.service';
import * as _ from 'lodash';
import * as XLSX from 'XLSX';
import Swal from 'sweetalert2';
import { environment } from 'src/environments/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css'],
})
export class UserFormComponent implements OnInit {
  userForm!: FormGroup;
  excelForm!: FormGroup;
  Editing = false;
  submitted = false;
  submitted1 = false;
  id: any;
  excelName: any = '';
  uploadApprove = false;
  userDetails: any;
  passData = true;
  excelData: any = [];
  quantity = 1;
  uploadedExcel = false;
  UserData: any;
  userWrongDetails: any;
  undefinedRows: number[] = []; // Array to store row numbers of undefined fields
  profileImage: any;
  localprofileImage: any;
  imgBaseUrl: string = environment.imgBaseUrl;
  profileImage1: any;
  localprofileImage1: any;
  email: any;

  // images
  showApiBanner: boolean = false;
  showApiProfileImage: boolean = false;

  // profile image
  profileImageUrl: any = '';
  showCloseProfileImage: boolean = false;

  // banner image
  companyBanner: any = '';
  bannerURL: any = '';
  showCloseBanner: boolean = false;

  ///links Array And Links variables
  linksGetArray: any;
  faceBookLink: any = '';
  whatsAppLink: any = '';
  instagramLink: any = '';
  linkedInLink: any = '';
  payPalLink: any = '';
  twitterLink: any = '';
  spotifyLink: any = '';
  pinterestLink: any = '';
  soundcloudLink: any = '';
  discordLink: any = '';
  tiktokLink: any = '';
  twitchLink: any = '';
  bookingComLink: any = '';
  tripadvisorLink: any = '';
  airBnbLink: any = '';
  onlyFansLink: any = '';
  redditLink: any = '';
  mySpaceLink: any = '';
  snapChatLink: any = '';
  websiteLink: any = '';
  // social media Id's

  faceBookId: any = '';
  whatsAppId: any = '';
  instagramId: any = '';
  linkedInId: any = '';
  payPalId: any = '';
  twitterId: any = '';
  spotifyId: any = '';
  pinterestId: any = '';
  soundcloudId: any = '';
  discordId: any = '';
  tiktokId: any = '';
  twitchId: any = '';
  bookingComId: any = '';
  tripadvisorId: any = '';
  airBnbId: any = '';
  onlyFansId: any = '';
  redditId: any = '';
  mySpaceId: any = '';
  snapChatId: any = '';
  websiteId: any = '';
  dissableUploadButton = false;

  //owner id variables
  OwnersList: any;
  firstNameandLastName: any = [];
  arraysearch: any = [];
  ownerid: any;
  owneremail: any;
  ceva: any;

  comapnyOwner: any;

  // @ViewChild('staticBackdrop', { static: true }) modal!: ElementRef;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private ServicesService: ServicesService,
    private toaster: ToastrService,
    private spinner: NgxSpinnerService,
    private excelService: ExcelService,
    private modalService: NgbModal
  ) { }

  ngOnInit(): void {
    this.userForm = new FormGroup({
      firstName: new FormControl('', [Validators.required]),
      lastName: new FormControl('', [Validators.required]),
      companyName: new FormControl(''),
      owners: new FormControl('', [Validators.required]),
      jobPosition: new FormControl(''),
      city: new FormControl(''),
      email: new FormControl('', [
        Validators.required,
        Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,3}$'),
      ]),
      phone: new FormControl('', [
        Validators.required,
        Validators.pattern(/^\+?[0-9]{8,16}$/),
      ]),
      bio: new FormControl(''),
      faceBook: new FormControl(''),
      whatsApp: new FormControl(''),
      instagram: new FormControl(''),
      linkedIn: new FormControl(''),
      payPal: new FormControl(''),
      twitter: new FormControl(''),
      spotify: new FormControl(''),
      pinterest: new FormControl(''),
      soundcloud: new FormControl(''),
      discord: new FormControl(''),
      tiktok: new FormControl(''),
      twitch: new FormControl(''),
      bookingCom: new FormControl(''),
      tripadvisor: new FormControl(''),
      airBnb: new FormControl(''),
      reddit: new FormControl(''),
      mySpace: new FormControl(''),
      snapChat: new FormControl(''),
      website: new FormControl(''),
    });
    // onlyFans: new FormControl(''),

    this.excelForm = new FormGroup({
      owners: new FormControl('', [Validators.required]),
    });

    this.route.params.subscribe((res: any) => {
      this.id = res.id;
    });
    this.getlist();

    if (this.id != null) {
      this.getUserDetails();
    }
  }

  // validations
  get f(): { [key: string]: AbstractControl } {
    return this.userForm.controls;
  }
  get f1(): { [key: string]: AbstractControl } {
    return this.excelForm.controls;
  }

  getUserDetails() {
    this.Editing = true;
    this.spinner.show();
    this.ServicesService.getSpecificFaq(ApiUrl.getAddedUser, this.id).subscribe(
      {
        next: (res: any) => {
          // console.log(res)
          this.spinner.hide();
          this.UserData = res.data[0];
          this.comapnyOwner = this.UserData.upgradeAsCompOwner;
          if (this.UserData?.ceva) {
            this.ceva = this.UserData.ceva;
          } else {
            this.ceva = 0;
          }
          this.linksGetArray = this.UserData?.socialLinks?.map((x: any) => {
            var type = x.type;
            var link = x.link;
            var mediaId = x._id;
            if (type == 'Facebook') {
              this.faceBookLink = link;
              this.faceBookId = mediaId;
            } else if (type == 'WhatsApp') {
              this.whatsAppLink = link;
              this.whatsAppId = mediaId;
            } else if (type == 'Instagram') {
              this.instagramLink = link;
              this.instagramId = mediaId;
            } else if (type == 'LinkedIn') {
              this.linkedInLink = link;
              this.linkedInId = mediaId;
            } else if (type == 'PayPal') {
              this.payPalLink = link;
              this.payPalId = mediaId;
            } else if (type == 'Twitter') {
              this.twitterLink = link;
              this.twitterId = mediaId;
            } else if (type == 'Spotify') {
              this.spotifyLink = link;
              this.spotifyId = mediaId;
            } else if (type == 'Pinterest') {
              this.pinterestLink = link;
              this.pinterestId = mediaId;
            } else if (type == 'Soundcloud') {
              this.soundcloudLink = link;
              this.soundcloudId = mediaId;
            } else if (type == 'Discord') {
              this.discordLink = link;
              this.discordId = mediaId;
            } else if (type == 'Tiktok') {
              this.tiktokLink = link;
              this.tiktokId = mediaId;
            } else if (type == 'Twitch') {
              this.twitchLink = link;
              this.twitchId = mediaId;
            } else if (type == 'Booking.com') {
              this.bookingComLink = link;
              this.bookingComId = mediaId;
            } else if (type == 'Tripadvisor') {
              this.tripadvisorLink = link;
              this.tripadvisorId = mediaId;
            } else if (type == 'Airbnb') {
              this.airBnbLink = link;
              this.airBnbId = mediaId;
            } else if (type == 'Reddit') {
              this.redditLink = link;
              this.redditId = mediaId;
            } else if (type == 'Myspace') {
              this.mySpaceLink = link;
              this.mySpaceId = mediaId;
            } else if (type == 'Snapchat') {
              this.snapChatLink = link;
              this.snapChatId = mediaId;
            }
          });

          this.websiteLink = this.UserData?.websiteLink[0]?.link;

          // else if (type == 'Website') {
          //   this.websiteLink = link;
          //   this.websiteId = mediaId
          // }
          this.userForm.controls['firstName'].setValue(
            this.UserData?.firstName
          );
          this.userForm.controls['lastName'].setValue(this.UserData?.lastName);
          this.userForm.controls['owners'].setValue('dummyOwnerId');
          if (this.UserData?.companyName) {
            this.userForm.controls['companyName'].setValue(
              this.UserData?.companyName
            );
          } else {
            this.userForm.controls['companyName'].setValue('');
          }
          if (this.UserData?.jobPosition) {
            this.userForm.controls['jobPosition'].setValue(
              this.UserData?.jobPosition
            );
          } else {
            this.userForm.controls['jobPosition'].setValue('');
          }
          if (this.UserData?.city) {
            this.userForm.controls['city'].setValue(this.UserData?.city);
          } else {
            this.userForm.controls['city'].setValue('');
          }
          this.userForm.controls['email'].setValue(this.UserData?.email);
          this.userForm.controls['phone'].setValue(this.UserData?.phoneNumber);
          this.userForm.controls['bio'].setValue(this.UserData?.bio);
          this.userForm.controls['faceBook'].setValue(this.faceBookLink);
          this.userForm.controls['whatsApp'].setValue(this.whatsAppLink);
          this.userForm.controls['instagram'].setValue(this.instagramLink);
          this.userForm.controls['linkedIn'].setValue(this.linkedInLink);
          this.userForm.controls['payPal'].setValue(this.payPalLink);
          this.userForm.controls['twitter'].setValue(this.twitterLink);
          this.userForm.controls['spotify'].setValue(this.spotifyLink);
          this.userForm.controls['pinterest'].setValue(this.pinterestLink);
          this.userForm.controls['soundcloud'].setValue(this.soundcloudLink);
          this.userForm.controls['discord'].setValue(this.discordLink);
          this.userForm.controls['tiktok'].setValue(this.tiktokLink);
          this.userForm.controls['twitch'].setValue(this.twitchLink);
          this.userForm.controls['bookingCom'].setValue(this.bookingComLink);
          this.userForm.controls['tripadvisor'].setValue(this.tripadvisorLink);
          this.userForm.controls['airBnb'].setValue(this.airBnbLink);
          // this.userForm.controls['onlyFans'].setValue(this.onlyFansLink);
          this.userForm.controls['reddit'].setValue(this.redditLink);
          this.userForm.controls['mySpace'].setValue(this.mySpaceLink);
          this.userForm.controls['snapChat'].setValue(this.snapChatLink);
          this.userForm.controls['website'].setValue(this.websiteLink);

          if (
            this.UserData?.profileImage &&
            this.UserData?.profileImage?.length > 0
          ) {
            this.showApiProfileImage = true;
            this.showCloseProfileImage = true;
          } else {
            this.showApiProfileImage = false;
          }
          if (
            this.UserData?.bannerImage &&
            this.UserData?.bannerImage?.length > 0
          ) {
            this.showApiBanner = true;
            this.showCloseBanner = true;
          } else {
            this.showApiBanner = false;
          }
          this.email = this.UserData?.email;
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
        },
      }
    );
  }

  // Profile Image Preview
  onSelectFile(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.profileImage = event.target.files[0];
      var reader = new FileReader();
      var extension = event.target.files[0].name.split('.').pop();
      // if (extension == 'PNG' || extension == 'png') {
      if (
        extension == 'JPG' ||
        extension == 'jpg' ||
        extension == 'jpeg' ||
        extension == 'JPEG' ||
        extension == 'PNG' ||
        extension == 'png'
      ) {
        reader.readAsDataURL(event.target.files[0]); // read file as data url
        reader.onload = (event: any) => {
          // called once readAsDataURL is completed
          this.profileImageUrl = event.target.result;
          this.showCloseProfileImage = true;
        };
      } else {
        // this.toastr.error("Only PNG file is required")
        this.toaster.error('Only JPG/jpg/JPEG/jpeg/PNG/png file is required');
        return;
      }
    }
  }
  // remove profile image
  removeProfileImage() {
    this.showCloseProfileImage = false;
    this.profileImageUrl = '';
    this.profileImage = '';
    this.showApiProfileImage = false;
  }
  // Banner Image Preview
  onSelectFile2(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.companyBanner = event.target.files[0];
      var reader = new FileReader();
      var extension = event.target.files[0].name.split('.').pop();
      if (
        extension == 'JPG' ||
        extension == 'jpg' ||
        extension == 'jpeg' ||
        extension == 'JPEG' ||
        extension == 'PNG' ||
        extension == 'png'
      ) {
        reader.readAsDataURL(event.target.files[0]); // read file as data url
        reader.onload = (event: any) => {
          // called once readAsDataURL is completed
          this.bannerURL = event.target.result;
          this.showCloseBanner = true;
        };
      } else {
        this.toaster.error('Only JPG/jpg/JPEG/jpeg/PNG/png file is required');
        return;
      }
    }
  }
  // remove banner
  removeCompanyBanner() {
    this.showCloseBanner = false;
    this.bannerURL = '';
    this.companyBanner = '';
    this.showApiBanner = false;
  }

  submit() {
    this.submitted = true;
    if (this.userForm.invalid) {
      for (const control of Object.keys(this.userForm.controls)) {
        this.userForm.controls[control].markAsTouched();
      }
      return;
    }

    if (this.profileImage == undefined && this.profileImage == null) {
      this.profileImage = '';
    }

    if (this.profileImage1 == undefined && this.profileImage1 == null) {
      this.profileImage1 = '';
    }

    var links = [
      {
        type: 'Facebook',
        link: this.userForm.controls['faceBook'].value
          ? this.userForm.controls['faceBook'].value.trim()
          : '',
      },
      {
        type: 'WhatsApp',
        link: this.userForm.controls['whatsApp'].value
          ? this.userForm.controls['whatsApp'].value.trim()
          : '',
      },
      {
        type: 'Instagram',
        link: this.userForm.controls['instagram'].value
          ? this.userForm.controls['instagram'].value.trim()
          : '',
      },
      {
        type: 'LinkedIn',
        link: this.userForm.controls['linkedIn'].value
          ? this.userForm.controls['linkedIn'].value.trim()
          : '',
      },
      {
        type: 'PayPal',
        link: this.userForm.controls['payPal'].value
          ? this.userForm.controls['payPal'].value.trim()
          : '',
      },
      {
        type: 'Twitter',
        link: this.userForm.controls['twitter'].value
          ? this.userForm.controls['twitter'].value.trim()
          : '',
      },
      {
        type: 'Spotify',
        link: this.userForm.controls['spotify'].value
          ? this.userForm.controls['spotify'].value.trim()
          : '',
      },
      {
        type: 'Pinterest',
        link: this.userForm.controls['pinterest'].value
          ? this.userForm.controls['pinterest'].value.trim()
          : '',
      },
      {
        type: 'Soundcloud',
        link: this.userForm.controls['soundcloud'].value
          ? this.userForm.controls['soundcloud'].value.trim()
          : '',
      },
      {
        type: 'Discord',
        link: this.userForm.controls['discord'].value
          ? this.userForm.controls['discord'].value.trim()
          : '',
      },
      {
        type: 'Tiktok',
        link: this.userForm.controls['tiktok'].value
          ? this.userForm.controls['tiktok'].value.trim()
          : '',
      },
      {
        type: 'Twitch',
        link: this.userForm.controls['twitch'].value
          ? this.userForm.controls['twitch'].value.trim()
          : '',
      },
      {
        type: 'Booking.com',
        link: this.userForm.controls['bookingCom'].value
          ? this.userForm.controls['bookingCom'].value.trim()
          : '',
      },
      {
        type: 'Tripadvisor',
        link: this.userForm.controls['tripadvisor'].value
          ? this.userForm.controls['tripadvisor'].value.trim()
          : '',
      },
      {
        type: 'Airbnb',
        link: this.userForm.controls['airBnb'].value
          ? this.userForm.controls['airBnb'].value.trim()
          : '',
      },
      // {
      //   type: "Onlyfans",
      //   link: this.userForm.controls['onlyFans'].value ? this.userForm.controls['onlyFans'].value.trim() : ""
      // },
      {
        type: 'Website',
        link: this.userForm.controls['website'].value
          ? this.userForm.controls['website'].value.trim()
          : '',
      },
      {
        type: 'Reddit',
        link: this.userForm.controls['reddit'].value
          ? this.userForm.controls['reddit'].value.trim()
          : '',
      },
      {
        type: 'Myspace',
        link: this.userForm.controls['mySpace'].value
          ? this.userForm.controls['mySpace'].value.trim()
          : '',
      },
      {
        type: 'Snapchat',
        link: this.userForm.controls['snapChat'].value
          ? this.userForm.controls['snapChat'].value.trim()
          : '',
      },
    ];

    var formData: any = new FormData();

    links.forEach((link, index) => {
      formData.append(`links[${index}][type]`, link.type);
      formData.append(`links[${index}][link]`, link.link);
    });
    formData.append(
      'firstName',
      this.userForm.controls['firstName'].value.trim()
    );
    formData.append(
      'lastName',
      this.userForm.controls['lastName'].value.trim()
    );
    formData.append(
      'companyName',
      this.userForm.controls['companyName']?.value
        ? this.userForm.controls['companyName'].value.trim()
        : ''
    );

    if (this.id != null) {
      formData.append('userId', '');
    } else {
      formData.append('userId', this.ownerid);
    }
    formData.append(
      'jobPosition',
      this.userForm.controls['jobPosition'].value
        ? this.userForm.controls['jobPosition'].value.trim()
        : ''
    );
    formData.append(
      'city',
      this.userForm.controls['city'].value
        ? this.userForm.controls['city'].value.trim()
        : ''
    );
    formData.append('phoneNumber', this.userForm.controls['phone'].value);
    formData.append('email', this.userForm.controls['email'].value.trim());
    formData.append(
      'bio',
      this.userForm.controls['bio'].value
        ? this.userForm.controls['bio'].value.trim()
        : ''
    );

    // if banner is added or updated then send new banner image else send api banner image path
    if (this.showApiBanner == false) {
      formData.append('bannerImage', this.companyBanner);
    } else {
      formData.append('bannerImage', this.UserData?.bannerImage);
    }
    // if logo is added or updated then send new logo image else send api logo image path
    if (this.showApiProfileImage == false) {
      formData.append('profileImage', this.profileImage);
    } else {
      formData.append('profileImage', this.UserData?.profileImage);
    }
    formData.append('ceva', parseFloat(this.ceva));

    // console.log(Object.fromEntries(formData), 'allformdata');

    if (this.Editing == false) {
      this.spinner.show();
      this.ServicesService.postRequest(ApiUrl.addUser, formData).subscribe({
        next: (res: any) => {
          this.spinner.hide();
          // console.log(res)
          if (res.success == true) {
            this.toaster.success('Your account has been created.');
            this.router.navigateByUrl('/dashboard/users');
          } else {
            this.spinner.hide();
            this.toaster.error(res.message);
          }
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
        },
      });
    } else if (this.Editing == true) {
      this.spinner.show();
      this.ServicesService.PutReqWithIdAndData(
        ApiUrl.updateUser,
        this.id,
        formData
      ).subscribe({
        next: (res: any) => {
          // console.log(res, 'update respone')
          if (res.message == 'Updated Successfully.') {
            this.toaster.success(res.message);
            this.spinner.hide();
            this.router.navigateByUrl('/dashboard/users');
          } else {
            this.spinner.hide();
            this.toaster.error(res.message);
          }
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
        },
      });
    }
  }

  confirmUploadExcel() {
    Swal.fire({
      title: 'Are you sure want to Submit this Excel ?',
      text:
        'These Serial numbers' +
        ' ' +
        this.undefinedRows +
        ' ' +
        'have incorrect data and these details accounts will not be created.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Submit it!',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#000000',
    }).then((result) => {
      if (result.value) {
        this.SubmitUsersExcel();
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        return;
      }
    });
  }

  data1 = [
    {
      name: 'Sample', //sheet1 with name data1
      values: [
        { header: 'Serial No.', value: '' },
        { header: 'First Name', value: '' },
        { header: 'Last Name', value: '' },
        { header: 'Company Name (Optional)', value: '' },
        { header: 'Job Position (Optional)', value: '' },
        { header: 'City (Optional)', value: '' },
        { header: 'Email', value: '' },
        { header: 'Phone Number', value: '' },
        { header: 'Bio (Optional)', value: '' },
        { header: 'Facebook', value: '' },
        { header: 'WhatsApp', value: '' },
        { header: 'Instagram', value: '' },
        { header: 'LinkedIn', value: '' },
        { header: 'PayPal', value: '' },
        { header: 'Twitter', value: '' },
        { header: 'Spotify', value: '' },
        { header: 'Pinterest', value: '' },
        { header: 'Soundcloud', value: '' },
        { header: 'Discord', value: '' },
        { header: 'Tiktok', value: '' },
        { header: 'Twitch', value: '' },
        { header: 'Booking.com', value: '' },
        { header: 'Tripadvisor', value: '' },
        { header: 'Airbnb', value: '' },
        { header: 'Snapchat', value: '' },
        { header: 'Reddit', value: '' },
        { header: 'Myspace', value: '' },
        { header: 'Website', value: '' },
      ],
    },
  ];
  // { header: "Onlyfans", value: '' },

  workbookData = this.transform(this.data1);

  transform(data: { name: any; values: any }[]) {
    const noOfRowaToGenerate = 1;
    return data.map(({ name, values }) => {
      const headers = values.reduce(
        (prev: any, next: { header: any; value: { name: any }[] }) => ({
          ...prev,
          [next.header]: Array.isArray(next.value)
            ? next.value.map(({ name }) => name)
            : next.value,
        }),
        {}
      );
      return {
        workSheet: name,
        rows: Array(noOfRowaToGenerate).fill(headers),
      };
    });
  }

  downloadDummyFile() {
    this.excelService.exportAsExcelFile(this.workbookData, 'Sample');
  }

  // check if file is selected or not
  checkUpload() {
    if (this.uploadApprove == false) {
      this.toaster.error('Please Select File');
    } else {
      this.submitted1 = true;
      if (this.excelForm.invalid) {
        for (const control of Object.keys(this.excelForm.controls)) {
          this.excelForm.controls[control].markAsTouched();
        }
        return;
      }

      // this.toaster.success("Excel uploaded Successfully")
      if (this.undefinedRows.length > 0) {
        // console.log(this.undefinedRows, "undefined rows");
        this.confirmUploadExcel();
      } else this.SubmitUsersExcel();
    }
  }

  addFile(ev: any) {
    this.excelName = '';
    let workBook: any;
    let jsonData: any;
    const reader = new FileReader();
    const file = ev.target.files[0];
    this.undefinedRows = [];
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
        this.toaster.error(
          'Please upload valid excel sheet or you can download dummy excel sheet from the link given below'
        );
      }

      this.userDetails = [];

      jsonData.Sample.map((arr: any, index: number) => {
        let ValidFields = false;

        if (
          arr?.['Serial No.'] == undefined ||
          (String(arr?.['Serial No.'])?.trim().length == 0 &&
            arr?.['First Name'] != undefined &&
            arr?.['Last Name'] != undefined &&
            arr?.Email != undefined &&
            arr?.['Phone Number'] != undefined &&
            arr?.['First Name']?.trim().length != 0 &&
            arr?.['Last Name']?.trim().length != 0 &&
            arr?.Email?.trim().length != 0 &&
            String(arr?.['Phone Number'])?.trim().length != 0 &&
            String(arr?.['Phone Number'])?.trim().length >= 8 &&
            // String(arr?.['Phone Number'])?.trim().length <= 16 &&
            arr?.Email?.trim().match(
              '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,3}$'
            ) !== null)
        ) {
          this.toaster.error('serial number is not present');
          this.dissableUploadButton = true;
          // console.log(arr?.['Serial No.'], 'Serial No.');

          return;
        } else {
          if (
            arr?.['First Name'] != undefined &&
            arr?.['Last Name'] != undefined &&
            arr?.Email != undefined &&
            arr?.['Phone Number'] != undefined &&
            arr?.['First Name']?.trim().length != 0 &&
            arr?.['Last Name']?.trim().length != 0 &&
            arr?.Email?.trim().length != 0 &&
            String(arr?.['Phone Number'])?.trim().length != 0 &&
            String(arr?.['Phone Number'])?.trim().length >= 8 &&
            String(arr?.['Phone Number'])?.trim().length <= 16 &&
            arr?.Email?.trim().match('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,3}$') !== null
          ) {
            var modifiedEmail: any = arr?.Email;
            modifiedEmail = modifiedEmail.trim().toLowerCase();

            this.userDetails.push({
              firstName: arr?.['First Name'] ? arr?.['First Name'] : '',
              lastName: arr?.['Last Name'] ? arr?.['Last Name'] : '',
              companyName: arr?.['Company Name (Optional)']
                ? arr?.['Company Name (Optional)']
                : '',
              jobPosition: arr?.['Job Position (Optional)']
                ? arr?.['Job Position (Optional)']
                : '',
              city: arr?.['City (Optional)'] ? arr?.['City (Optional)'] : '',
              phoneNumber: String(arr?.['Phone Number'])?.trim()
                ? String(arr?.['Phone Number'])?.trim()
                : '',
              email: modifiedEmail ? modifiedEmail : '',

              bio: arr?.['Bio (Optional)'] ? arr?.['Bio (Optional)'] : '',
              links: [
                {
                  type: 'Facebook',
                  link:
                    arr?.['Facebook'] == undefined
                      ? ''
                      : arr?.['Facebook'].trim()
                        ? arr?.['Facebook'].trim()
                        : '',
                },
                {
                  type: 'WhatsApp',
                  link:
                    arr?.['WhatsApp'] == undefined
                      ? ''
                      : arr?.['WhatsApp'].trim()
                        ? arr?.['WhatsApp'].trim()
                        : '',
                },
                {
                  type: 'Instagram',
                  link:
                    arr?.['Instagram'] == undefined
                      ? ''
                      : arr?.['Instagram'].trim()
                        ? arr?.['Instagram'].trim()
                        : '',
                },
                {
                  type: 'LinkedIn',
                  link:
                    arr?.['LinkedIn'] == undefined
                      ? ''
                      : arr?.['LinkedIn'].trim()
                        ? arr?.['LinkedIn'].trim()
                        : '',
                },
                {
                  type: 'PayPal',
                  link:
                    arr?.['PayPal'] == undefined
                      ? ''
                      : arr?.['PayPal'].trim()
                        ? arr?.['PayPal'].trim()
                        : '',
                },
                {
                  type: 'Twitter',
                  link:
                    arr?.['Twitter'] == undefined
                      ? ''
                      : arr?.['Twitter'].trim()
                        ? arr?.['Twitter'].trim()
                        : '',
                },
                {
                  type: 'Spotify',
                  link:
                    arr?.['Spotify'] == undefined
                      ? ''
                      : arr?.['Spotify'].trim()
                        ? arr?.['Spotify'].trim()
                        : '',
                },
                {
                  type: 'Pinterest',
                  link:
                    arr?.['Pinterest'] == undefined
                      ? ''
                      : arr?.['Pinterest'].trim()
                        ? arr?.['Pinterest'].trim()
                        : '',
                },
                {
                  type: 'Soundcloud',
                  link:
                    arr?.['Soundcloud'] == undefined
                      ? ''
                      : arr?.['Soundcloud'].trim()
                        ? arr?.['Soundcloud'].trim()
                        : '',
                },
                {
                  type: 'Discord',
                  link:
                    arr?.['Discord'] == undefined
                      ? ''
                      : arr?.['Discord'].trim()
                        ? arr?.['Discord'].trim()
                        : '',
                },
                {
                  type: 'Tiktok',
                  link:
                    arr?.['Tiktok'] == undefined
                      ? ''
                      : arr?.['Tiktok'].trim()
                        ? arr?.['Tiktok'].trim()
                        : '',
                },
                {
                  type: 'Twitch',
                  link:
                    arr?.['Twitch'] == undefined
                      ? ''
                      : arr?.['Twitch'].trim()
                        ? arr?.['Twitch'].trim()
                        : '',
                },
                {
                  type: 'Booking.com',
                  link:
                    arr?.['Booking.com'] == undefined
                      ? ''
                      : arr?.['Booking.com'].trim()
                        ? arr?.['Booking.com'].trim()
                        : '',
                },
                {
                  type: 'Tripadvisor',
                  link:
                    arr?.['Tripadvisor'] == undefined
                      ? ''
                      : arr?.['Tripadvisor'].trim()
                        ? arr?.['Tripadvisor'].trim()
                        : '',
                },
                {
                  type: 'Airbnb',
                  link:
                    arr?.['Airbnb'] == undefined
                      ? ''
                      : arr?.['Airbnb'].trim()
                        ? arr?.['Airbnb'].trim()
                        : '',
                },
                // {
                //   type: "Onlyfans",
                //   link: arr?.['Onlyfans'] == undefined ? '' : (arr?.['Onlyfans'].trim() ? arr?.['Onlyfans'].trim() : ''),
                {
                  type: 'Website',
                  link:
                    arr?.['Website'] == undefined
                      ? ''
                      : arr?.['Website'].trim()
                        ? arr?.['Website'].trim()
                        : '',
                },

                {
                  type: 'Reddit',
                  link:
                    arr?.['Reddit'] == undefined
                      ? ''
                      : arr?.['Reddit'].trim()
                        ? arr?.['Reddit'].trim()
                        : '',
                },
                {
                  type: 'Myspace',
                  link:
                    arr?.['Myspace'] == undefined
                      ? ''
                      : arr?.['Myspace'].trim()
                        ? arr?.['Myspace'].trim()
                        : '',
                },
                {
                  type: 'Snapchat',
                  link:
                    arr?.['Snapchat'] == undefined
                      ? ''
                      : arr?.['Snapchat'].trim()
                        ? arr?.['Snapchat'].trim()
                        : '',
                },
              ],
            });
            this.dissableUploadButton = false;
          } else {
            // console.log(arr, 'arr')
            // console.log(String(arr?.['Serial No.']))

            // console.log('i should not be here')
            // const rowNumber = index + 2;
            // console.log(`Invalid email format in row ${rowNumber}`);
            if (
              String(arr?.['Serial No.']).trim()?.length > 0 &&
              arr?.['Serial No.'] != undefined
            ) {
              this.undefinedRows.push(arr?.['Serial No.']); // Adding row number (+2 because array index starts at 0 and row number starts at 2)
            }
            // console.log(this.undefinedRows, 'wt');
          }
        }
      });

      if (this.passData == false) {
        this.userDetails = [];
        this.passData = true;
      }
      // console.log(this.userDetails, 'userdetails array')
      // console.log(this.undefinedRows, 'undefined rows array')

      if (this.userDetails.length > 0) {
        this.excelName = ev.target.files[0].name;
        // console.log(this.excelName)
        this.excelData = {
          ['userDetails']: this.userDetails,
        };
        this.quantity = this.userDetails.length;
        this.uploadApprove = true;
        // }
      } else {
        this.toaster.error(
          'Please upload valid excel sheet or you can download dummy excel sheet from the link given below'
        );
      }
      // if (this.undefinedRows.length > 0) {
      //   console.log('Rows with undefined fields:', this.undefinedRows);
      // }
    };

    reader.readAsBinaryString(file);
  }

  SubmitUsersExcel() {
    var obj = {
      data: this.userDetails,
      userId: this.ownerid,
    };
    // console.log(obj)
    document.getElementById('ModalClose')?.click();
    this.spinner.show();
    this.ServicesService.postRequest(ApiUrl.addExcelUser, obj).subscribe({
      next: (res: any) => {
        // console.log(res)
        if (res.success == true) {
          this.toaster.success('Your account has been created.');
          this.spinner.hide();
          this.router.navigateByUrl('/dashboard/users');
        } else {
          this.spinner.hide();
          this.toaster.error(res.message);
        }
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
      },
    });
  }

  getlist() {
    this.ServicesService.GetListofOwners(ApiUrl.companyOwners).subscribe({
      next: (res: any) => {
        this.OwnersList = res.data;
        this.OwnersList.map((x: any) => {
          var name = x.firstName + ' ' + x.lastName + ' (' + x.email + ') ';
          var id = x._id;
          var email = x.email;
          // this.firstNameandLastName.push(name)
          this.firstNameandLastName = [...this.firstNameandLastName, name];
          this.arraysearch.push({ name: name, id: id, email: email });
        });
      },
      error: (err: any) => {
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
      },
    });
  }

  SelectOwnerExcel() {
    var name: any = this.excelForm.value['owners'];
    if (name != null && name != undefined) {
      this.ownerid = this.arraysearch.find(
        (item: any) => item?.name == name
      ).id;
      this.owneremail = this.arraysearch.find(
        (item: any) => item?.name == name
      ).email;
    }
  }

  SelectOwner() {
    var name: any = this.userForm.value['owners'];
    if (name != null && name != undefined) {
      this.ownerid = this.arraysearch.find(
        (item: any) => item?.name == name
      ).id;
      this.owneremail = this.arraysearch.find(
        (item: any) => item?.name == name
      ).email;
    }
  }

  // onPhoneInputChange(event: Event) {
  //   const inputElement = event.target as HTMLInputElement;
  //   inputElement.value = inputElement.value.replace(/[^0-9+]/g, ''); // Allow only numbers and plus sign
  // }

  onPhoneInputChange(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    const inputValue = inputElement.value;
    // Validate the input manually
    if (/^\+?[0-9]{8,16}$/.test(inputValue)) {
      this.userForm.controls['phone'].setErrors(null); // Clear any previous errors
    } else {
      this.userForm.controls['phone'].setErrors({ invalidInput: true });
    }
  }

  changesCeva(data: any) {
    this.ceva = data;
  }
}
