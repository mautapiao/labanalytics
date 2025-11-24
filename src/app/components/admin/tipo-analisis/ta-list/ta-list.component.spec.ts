import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaListComponent } from './ta-list.component';

describe('TaListComponent', () => {
  let component: TaListComponent;
  let fixture: ComponentFixture<TaListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
