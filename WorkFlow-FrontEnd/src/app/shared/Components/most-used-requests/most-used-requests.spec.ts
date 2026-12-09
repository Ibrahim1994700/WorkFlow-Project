import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MostUsedRequests } from './most-used-requests';

describe('MostUsedRequests', () => {
  let component: MostUsedRequests;
  let fixture: ComponentFixture<MostUsedRequests>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MostUsedRequests],
    }).compileComponents();

    fixture = TestBed.createComponent(MostUsedRequests);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
