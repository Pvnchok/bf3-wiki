import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapGallery } from './map-gallery';

describe('MapGallery', () => {
  let component: MapGallery;
  let fixture: ComponentFixture<MapGallery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapGallery],
    }).compileComponents();

    fixture = TestBed.createComponent(MapGallery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
