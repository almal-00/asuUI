import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainArrea } from './main-arrea';

describe('MainArrea', () => {
  let component: MainArrea;
  let fixture: ComponentFixture<MainArrea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainArrea]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainArrea);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
