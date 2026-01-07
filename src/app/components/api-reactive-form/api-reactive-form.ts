import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { toast } from 'ngx-sonner';
import { Batch } from '../../schemas/batch';
import { BatchService } from '../../services/batch-service';

@Component({
  selector: 'app-api-reactive-form',
  imports: [
    ReactiveFormsModule,
    HlmButtonImports,
    HlmTableImports,
    HlmFieldImports,
    HlmInputImports,
  ],
  templateUrl: './api-reactive-form.html',
  styleUrl: './api-reactive-form.css',
})
export class ApiReactiveForm implements OnInit {
  batchService = inject(BatchService);
  batchList = signal<Batch[]>([]);

  editingBatchId: number | null = null;

  batchForm: FormGroup = new FormGroup({
    batchName: new FormControl('', [Validators.required]),
  });

  ngOnInit(): void {
    this.getAllBatches();
  }

  getAllBatches() {
    this.batchService.getAllBatches().subscribe({
      next: (result: any) => {
        this.batchList.set(result);
      },
      error: (error: any) => {
        toast('Error fetching batches', {
          description: error,
        });
      },
    });
  }

  onSubmit() {
    if (this.batchForm.invalid) {
      this.batchForm.markAllAsTouched();
      return;
    }

    const formValue = this.batchForm.value;

    if (this.editingBatchId) {
      const updatePayload = {
        batchId: this.editingBatchId,
        batchName: formValue.batchName,
      };

      this.batchService.updateBatch(updatePayload as Batch).subscribe({
        next: () => {
          toast('Update Success');
          this.getAllBatches();
          this.resetForm();
        },
        error: (error: any) => {
          toast('Update Error', {
            description: error.error.message,
          });
        },
      });
    } else {
      const createPayload = {
        batchName: formValue.batchName,
      };

      this.batchService.createBatch(createPayload as Batch).subscribe({
        next: () => {
          toast('Create Success');
          this.getAllBatches();
          this.resetForm();
        },
        error: (error: any) => {
          toast('Create Error', {
            description: error.error.message,
          });
        },
      });
    }
  }

  resetForm() {
    this.batchForm.reset();
    this.editingBatchId = null;
  }

  onEditBatch(data: Batch) {
    this.editingBatchId = data.batchId;

    this.batchForm.patchValue({
      batchName: data.batchName,
    });
  }

  onDeleteBatch(id: number) {
    const isConfirmed = confirm(`Are you sure want to delete Batch #${id}?`);

    if (isConfirmed == true) {
      this.batchService.deleteBatch(id).subscribe({
        next: (result: any) => {
          toast('Delete Success');
          this.getAllBatches();
        },
        error: (error: any) => {
          toast('Delete Error', {
            description: error.error.message,
          });
        },
      });
    }
  }
}
