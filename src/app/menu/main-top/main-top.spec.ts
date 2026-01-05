import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainTop } from './main-top';

describe('MainTop', () => {
  let component: MainTop;
  let fixture: ComponentFixture<MainTop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainTop]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainTop);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
