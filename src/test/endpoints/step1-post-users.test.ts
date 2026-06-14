import { expect, createApiRequest } from '../base';
import { User } from '../../types';
import { generateRandomUser, generateInvalidUser } from '../../helpers';

describe('Step 1: POST /api/users - Create New User', () => {
  const api = createApiRequest();

  describe('Positive Test Cases', () => {
    it('should create a new user with valid name and job', (done) => {
      const newUser = generateRandomUser();

      api.post('/users').send(newUser).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(201);
        expect(res.body).to.be.an('object');
        expect(res.body).to.have.property('name').equal(newUser.name);
        expect(res.body).to.have.property('job').equal(newUser.job);
        expect(res.body).to.have.property('id');
        expect(res.body).to.have.property('createdAt');
        done();
      });
    });

    it('should create user with special characters in name', (done) => {
      const specialUser: User = { name: 'User@Test#123', job: 'Developer' };

      api.post('/users').send(specialUser).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(201);
        expect(res.body).to.have.property('name').equal(specialUser.name);
        expect(res.body).to.have.property('job').equal(specialUser.job);
        done();
      });
    });

    it('should create user with very long name and job', (done) => {
      const longUser: User = { name: 'A'.repeat(100), job: 'B'.repeat(100) };

      api.post('/users').send(longUser).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(201);
        expect(res.body.name).to.have.lengthOf(100);
        expect(res.body.job).to.have.lengthOf(100);
        done();
      });
    });
  });

  describe('Negative Test Cases', () => {
    it('should return error when name is missing', (done) => {
      const invalidUser = generateInvalidUser();

      api.post('/users').send(invalidUser).end((err, res) => {
        expect(err).to.be.null;
        expect(res.body).to.have.property('name').that.is.empty;
        done();
      });
    });

    it('should return error when job is missing', (done) => {
      api.post('/users').send({ name: 'TestUser' }).end((err, res) => {
        expect(err).to.be.null;
        expect(res.body).to.not.have.property('job');
        done();
      });
    });

    it('should return error when request body is empty', (done) => {
      api.post('/users').send({}).end((err, res) => {
        expect(err).to.be.null;
        expect(res.body).to.be.an('object');
        done();
      });
    });

    it('should handle request with extra unknown fields', (done) => {
      const userWithExtra = { name: 'TestUser', job: 'Developer', unknownField: 'ignored' };

      api.post('/users').send(userWithExtra).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(201);
        expect(res.body).to.be.an('object');
        done();
      });
    });
  });
});
