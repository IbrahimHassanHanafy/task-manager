import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataViewerHeader } from './data-viewer-header';

describe('DataViewerHeader', () => {
  let component: DataViewerHeader;
  let fixture: ComponentFixture<DataViewerHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataViewerHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(DataViewerHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
