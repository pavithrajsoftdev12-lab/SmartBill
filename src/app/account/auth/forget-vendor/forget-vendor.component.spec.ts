import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForgetVendorComponent } from './forget-vendor.component';

describe('ForgetVendorComponent', () => {
  let component: ForgetVendorComponent;
  let fixture: ComponentFixture<ForgetVendorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ForgetVendorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ForgetVendorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
