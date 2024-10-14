import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreferenceFormDialogComponent } from './preference-form-dialog.component';

describe('PreferenceFormDialogComponent', () => {
  let component: PreferenceFormDialogComponent;
  let fixture: ComponentFixture<PreferenceFormDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreferenceFormDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreferenceFormDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
