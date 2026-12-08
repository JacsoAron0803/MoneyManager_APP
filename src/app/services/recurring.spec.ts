import { TestBed } from '@angular/core/testing';

import { Recurring } from './recurring';

describe('Recurring', () => {
  let service: Recurring;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Recurring);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
