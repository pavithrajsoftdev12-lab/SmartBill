import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlineActivationComponent } from './online-activation.component';

describe('OnlineActivationComponent', () => {
  let component: OnlineActivationComponent;
  let fixture: ComponentFixture<OnlineActivationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OnlineActivationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OnlineActivationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
