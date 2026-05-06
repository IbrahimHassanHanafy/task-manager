import { NgClass } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SliderModule } from 'primeng/slider';
import { ITaskDataTypeEnum } from 'src/app/@core/services/tasks/models/task-data-type.enum';
import { ITaskDataTypeModel } from 'src/app/@core/services/tasks/models/task-data-type.model';
import { TasksResource } from 'src/app/@core/services/tasks/tasks-resource';
import { DATA_TYPE_OPTIONS } from './tasks-type.data';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    InputTextModule,
    ButtonModule,
    SliderModule,
    NgClass
  ],
  templateUrl: './add-task.html',
  styleUrl: './add-task.scss',
})
export class AddTask implements OnInit {

  private tasksResource = inject(TasksResource);
  private fb = inject(FormBuilder);

  taskForm!: FormGroup;
  dataTypes: ITaskDataTypeModel[] = DATA_TYPE_OPTIONS;

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.taskForm = this.fb.group({
      taskName: ['', Validators.required],
      dataType: [null as ITaskDataTypeEnum | null, Validators.required],
      amount: [5, [Validators.required, Validators.min(1), Validators.max(80)]],
      intervalTime: [.5, [Validators.required, Validators.min(0.5), Validators.max(5)]],
      apiRndPoint: [{ value: '', disabled: true }, [Validators.required]]
    });
  }

  selectType(type: ITaskDataTypeEnum, endPoint: string) {
    this.taskForm?.patchValue({ dataType: type, apiRndPoint: endPoint });
  }

  isSelected(type: ITaskDataTypeEnum) {
    return this.taskForm?.value.dataType === type;
  }

  onSubmit() {
    if (this.taskForm?.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.tasksResource.add(this.taskForm?.getRawValue() as any);

    this.taskForm?.reset({
      amount: 5,
      intervalTime: .5
    });
  }
}