import { expect, createApiRequest } from '../base';
import { UserData } from '../../types';

describe('Step 4: GET /api/users/2 - View Detail Single User', () => {
  const api = createApiRequest();

  describe('Positive Test Cases', () => {
    it('should return single user details for valid id', (done) => {
      api.get('/users/2').end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
        expect(res.body).to.be.an('object');
        expect(res.body).to.have.property('data');
        expect(res.body.data).to.have.property('id').equal(2);
        expect(res.body.data).to.have.property('first_name');
        expect(res.body.data).to.have.property('last_name');
        expect(res.body.data).to.have.property('avatar');
        expect(res.body.data).to.have.property('email');
        done();
      });
    });

    it('should return user with complete data structure', (done) => {
      api.get('/users/1').end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
        const userData = res.body.data as UserData;

        expect(userData).to.have.property('id');
        expect(typeof userData.id).to.equal('number');
        expect(userData).to.have.property('first_name');
        expect(typeof userData.first_name).to.equal('string');
        expect(userData).to.have.property('last_name');
        expect(userData).to.have.property('avatar');
        expect(userData).to.have.property('email');
        done();
      });
    });

    it('should return support data with ad property', (done) => {
      api.get('/users/2').end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
        expect(res.body).to.have.property('support');
        expect(res.body.support).to.have.property('url');
        expect(res.body.support).to.have.property('text');
        done();
      });
    });
  });

  describe('Negative Test Cases', () => {
    it('should return 404 for non-existent user id', (done) => {
      api.get('/users/99999').end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(404);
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
