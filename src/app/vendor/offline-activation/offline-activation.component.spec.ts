import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfflineActivationComponent } from './offline-activation.component';

describe('OfflineActivationComponent', () => {
  let component: OfflineActivationComponent;
  let fixture: ComponentFixture<OfflineActivationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OfflineActivationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OfflineActivationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
