import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataViewerList } from './data-viewer-list';

describe('DataViewerList', () => {
  let component: DataViewerList;
  let fixture: ComponentFixture<DataViewerList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataViewerList],
    }).compileComponents();

    fixture = TestBed.createComponent(DataViewerList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
