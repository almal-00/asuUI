import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainBottom } from './main-bottom';

describe('MainBottom', () => {
  let component: MainBottom;
  let fixture: ComponentFixture<MainBottom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainBottom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainBottom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
