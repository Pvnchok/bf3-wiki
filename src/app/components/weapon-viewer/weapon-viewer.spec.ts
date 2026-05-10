import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeaponViewer } from './weapon-viewer';

describe('WeaponViewer', () => {
  let component: WeaponViewer;
  let fixture: ComponentFixture<WeaponViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeaponViewer],
    }).compileComponents();

    fixture = TestBed.createComponent(WeaponViewer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
