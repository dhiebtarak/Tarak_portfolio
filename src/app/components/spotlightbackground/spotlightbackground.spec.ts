import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Spotlightbackground } from './spotlightbackground.component';

describe('Spotlightbackground', () => {
  let component: Spotlightbackground;
  let fixture: ComponentFixture<Spotlightbackground>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Spotlightbackground]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Spotlightbackground);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
