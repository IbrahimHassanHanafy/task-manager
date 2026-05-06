import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataViewerProgress } from './data-viewer-progress';

describe('DataViewerProgress', () => {
  let component: DataViewerProgress;
  let fixture: ComponentFixture<DataViewerProgress>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataViewerProgress],
    }).compileComponents();

    fixture = TestBed.createComponent(DataViewerProgress);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
