import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfflineKeyComponent } from './offline-key.component';

describe('OfflineKeyComponent', () => {
  let component: OfflineKeyComponent;
  let fixture: ComponentFixture<OfflineKeyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OfflineKeyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OfflineKeyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
