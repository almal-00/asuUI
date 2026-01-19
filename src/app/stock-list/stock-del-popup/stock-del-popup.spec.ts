import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockDelPopup } from './stock-del-popup';

describe('StockDelPopup', () => {
  let component: StockDelPopup;
  let fixture: ComponentFixture<StockDelPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockDelPopup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StockDelPopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
