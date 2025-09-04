
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbIconLibraries, NbSidebarService } from '@nebular/theme';
import {
  NbMediaBreakpoint,
  NbMediaBreakpointsService,
  NbMenuItem,
  NbMenuService,
  NbThemeService,
} from '@nebular/theme';
import { filter } from 'rxjs';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  constructor(private sidebarService: NbSidebarService, private menuService: NbMenuService,
    private router: Router, private route: ActivatedRoute, private iconLibraries: NbIconLibraries) {
    this.iconLibraries.registerFontPack('font-awesome', { packClass: 'fa' });

    iconLibraries.registerSvgPack('my-icon', {
      'dashboard': '<img src="assets/images/stag icons/dashboard.svg" width="15px">',
      'user': '<img src="assets/images/stag icons/user.svg" width="15px">',
      'products': '<img src="assets/images/stag icons/products.svg" width="15px">',
      'list': '<img src="assets/images/stag icons/list.svg" width="15px">',
      'faq': '<img src="assets/images/stag icons/faq.svg" width="15px">',
      'blog': '<img src="assets/images/stag icons/Blogs.svg" width="15px">',
      'req': '<img src="assets/images/stag icons/req.svg" width="15px">',
      'orders': '<img src="assets/images/stag icons/orders.svg" width="15px">',
      'settings': '<img src="assets/images/stag icons/Vector.svg" width="15px">',
      'coupons': '<img src="assets/images/stag icons/coupons.svg" width="15px">',
      'logout': '<img src="assets/images/stag icons/logout.svg" width="15px">',
    });
  }


  ngOnInit(): void {
    this.menuService.onItemClick().subscribe((event) => {
      if (event.item.title === 'Logout') {
        this.confirmDeleteBox();
      }
    });
  }


  menu: NbMenuItem[] = [{
    title: 'Dashboard',
    link: '/dashboard',
    icon: { icon: 'dashboard', pack: 'my-icon' },
  }, {
    title: 'User',
    link: '/dashboard/users',
    icon: { icon: 'user', pack: 'my-icon' },

  }, {
    title: 'Products',
    link: '/dashboard/products',
    icon: { icon: 'products', pack: 'my-icon' },

  }, {
    title: 'Compatibility List',
    link: '/dashboard/compatibility-List',
    icon: { icon: 'list', pack: 'my-icon' },

  }, {
    title: 'FAQS',
    link: '/dashboard/faq',
    icon: { icon: 'faq', pack: 'my-icon' },
  }, {
    title: 'Upgrade Request',
    link: '/dashboard/upgrade-request',
    icon: { icon: 'req', pack: 'my-icon' },

  }, {
    title: 'Orders',
    link: '/dashboard/orders',
    icon: { icon: 'orders', pack: 'my-icon' },

  }, {
    title: 'Blogs',
    link: '/dashboard/blog',
    icon: { icon: 'blog', pack: 'my-icon' },
  },
  {
    title: 'Coupons',
    link: '/dashboard/coupons',
    icon: { icon: 'coupons', pack: 'my-icon' },

  },
  {
    title: 'Settings',
    link: '/dashboard/settings',
    icon: { icon: 'settings', pack: 'my-icon' },

  }, {
    title: 'Logout',
    data: { id: 'logout' },
    icon: { icon: 'logout', pack: 'my-icon' },
  }];


  confirmDeleteBox() {
    Swal.fire({
      title: 'Are you sure want to Logout?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes',
      cancelButtonText: 'No',
      confirmButtonColor: '#000000',
    }).then((result) => {
      if (result.value) {
        this.LogOut();
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        return;
      }
    });
  }

  LogOut() {
    localStorage.removeItem("Token");
    // sessionStorage.removeItem("Token");
    this.router.navigate(['/login'], { relativeTo: this.route });
  }

  showresponsive = false;


  toggle() {
    this.sidebarService.toggle(false, 'left');
  }

  toggleCompact() {
    this.sidebarService.toggle(true, 'left');
  }

  // toggleCompact() {
  //   this.sidebarService.toggle(true, 'right');
  // }
}

