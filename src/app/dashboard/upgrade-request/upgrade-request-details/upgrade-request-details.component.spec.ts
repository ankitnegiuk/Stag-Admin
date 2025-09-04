import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpgradeRequestDetailsComponent } from './upgrade-request-details.component';

describe('UpgradeRequestDetailsComponent', () => {
  let component: UpgradeRequestDetailsComponent;
  let fixture: ComponentFixture<UpgradeRequestDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpgradeRequestDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpgradeRequestDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
