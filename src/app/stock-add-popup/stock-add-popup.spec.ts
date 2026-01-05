import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockAddPopup } from './stock-add-popup';

describe('StockAddPopup', () => {
  let component: StockAddPopup;
  let fixture: ComponentFixture<StockAddPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockAddPopup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StockAddPopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
