import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DropListNavComponent } from './drop-list-nav.component';

describe('DropListNavComponent', () => {
  let component: DropListNavComponent;
  let fixture: ComponentFixture<DropListNavComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DropListNavComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DropListNavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
