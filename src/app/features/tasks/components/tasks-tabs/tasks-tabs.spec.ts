import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasksTabs } from './tasks-tabs';

describe('TasksTabs', () => {
  let component: TasksTabs;
  let fixture: ComponentFixture<TasksTabs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasksTabs],
    }).compileComponents();

    fixture = TestBed.createComponent(TasksTabs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
