import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiReactiveForm } from './api-reactive-form';

describe('ApiReactiveForm', () => {
  let component: ApiReactiveForm;
  let fixture: ComponentFixture<ApiReactiveForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiReactiveForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApiReactiveForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
