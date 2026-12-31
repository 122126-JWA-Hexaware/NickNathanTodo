import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToDoCard } from './to-do-card';

describe('ToDoCard', () => {
  let component: ToDoCard;
  let fixture: ComponentFixture<ToDoCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToDoCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToDoCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
