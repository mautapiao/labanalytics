import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaEditComponent } from './ta-edit.component';

describe('TaEditComponent', () => {
  let component: TaEditComponent;
  let fixture: ComponentFixture<TaEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
