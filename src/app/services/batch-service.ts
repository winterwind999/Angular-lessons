import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Batch } from '../schemas/batch';

@Injectable({
  providedIn: 'root',
})
export class BatchService {
  private readonly API_URL = 'https://api.freeprojectapi.com/api/FeesTracking/batches';

  http = inject(HttpClient);

  getAllBatches(): Observable<Batch[]> {
    return this.http.get<Batch[]>(this.API_URL);
  }

  createBatch(batch: Batch): Observable<Batch> {
    return this.http.post<Batch>(this.API_URL, batch);
  }

  updateBatch(batch: Batch): Observable<Batch> {
    return this.http.put<Batch>(`${this.API_URL}/${batch.batchId}`, batch);
  }

  deleteBatch(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
