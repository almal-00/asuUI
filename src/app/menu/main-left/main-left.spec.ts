import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainLeft } from './main-left';

describe('MainLeft', () => {
  let component: MainLeft;
  let fixture: ComponentFixture<MainLeft>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainLeft]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainLeft);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
