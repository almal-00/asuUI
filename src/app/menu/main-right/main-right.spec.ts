import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainRight } from './main-right';

describe('MainRight', () => {
  let component: MainRight;
  let fixture: ComponentFixture<MainRight>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainRight]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainRight);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
