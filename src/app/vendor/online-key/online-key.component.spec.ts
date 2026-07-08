import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlineKeyComponent } from './online-key.component';

describe('OnlineKeyComponent', () => {
  let component: OnlineKeyComponent;
  let fixture: ComponentFixture<OnlineKeyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OnlineKeyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OnlineKeyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
