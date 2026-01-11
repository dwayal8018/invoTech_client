import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BorrowingsComponentent } from './borrowings-componentent';

describe('BorrowingsComponentent', () => {
  let component: BorrowingsComponentent;
  let fixture: ComponentFixture<BorrowingsComponentent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BorrowingsComponentent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BorrowingsComponentent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
