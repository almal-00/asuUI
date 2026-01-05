import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuCurNode } from './menu-cur-node';

describe('MenuCurNode', () => {
  let component: MenuCurNode;
  let fixture: ComponentFixture<MenuCurNode>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuCurNode]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuCurNode);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
