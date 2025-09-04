import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCompatibilityListComponent } from './add-compatibility-list.component';

describe('AddCompatibilityListComponent', () => {
  let component: AddCompatibilityListComponent;
  let fixture: ComponentFixture<AddCompatibilityListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddCompatibilityListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddCompatibilityListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
