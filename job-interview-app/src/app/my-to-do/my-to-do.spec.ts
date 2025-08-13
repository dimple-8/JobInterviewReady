import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyToDo } from './my-to-do';

describe('MyToDo', () => {
  let component: MyToDo;
  let fixture: ComponentFixture<MyToDo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyToDo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyToDo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
