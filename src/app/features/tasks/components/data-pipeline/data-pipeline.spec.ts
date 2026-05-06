import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataPipeline } from './data-pipeline';

describe('DataPipeline', () => {
  let component: DataPipeline;
  let fixture: ComponentFixture<DataPipeline>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataPipeline],
    }).compileComponents();

    fixture = TestBed.createComponent(DataPipeline);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
