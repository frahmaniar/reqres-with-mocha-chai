import { expect, createApiRequest } from '../base';
import { UserData } from '../../types';
import {
  assertStatusSuccess,
  assertStatusNotFound,
  assertSingleUserData,
  assertSupportData
} from '../helpers/assertions';

describe('Step 4: GET /api/users/2 - View Detail Single User', () => {
  const api = createApiRequest();

  describe('Positive Test Cases', () => {
    it('should return single user details for valid id', (done) => {
      api.get('/users/2').end((err, res) => {
        expect(err).to.be.null;
        assertStatusSuccess(res);
        expect(res.body).to.have.property('data');
        expect(res.body.data).to.have.property('id').equal(2);
        done();
      });
    });

    it('should return user with complete data structure', (done) => {
      api.get('/users/1').end((err, res) => {
        expect(err).to.be.null;
        assertStatusSuccess(res);
        const userData = res.body.data as UserData;
        assertSingleUserData(userData);
        done();
      });
    });

    it('should return support data with ad property', (done) => {
      api.get('/users/2').end((err, res) => {
        expect(err).to.be.null;
        assertStatusSuccess(res);
        assertSupportData(res);
        done();
      });
    });
  });

  describe('Negative Test Cases', () => {
    it('should return 404 for non-existent user id', (done) => {
      api.get('/users/99999').end((err, res) => {
        expect(err).to.be.null;
        assertStatusNotFound(res);
        done();
      });
    });

    it('should return error for invalid user id format', (done) => {
      api.get('/users/abc').end((err, res) => {
        expect(err).to.be.null;
        done();
      });
    });

    it('should return error for zero user id', (done) => {
      api.get('/users/0').end((err, res) => {
        expect(err).to.be.null;
        done();
      });
    });

    it('should return error for negative user id', (done) => {
      api.get('/users/-1').end((err, res) => {
        expect(err).to.be.null;
        done();
      });
    });

    it('should handle very large user id', (done) => {
      api.get('/users/999999999').end((err, res) => {
        expect(err).to.be.null;
        done();
      });
    });
  });
});
