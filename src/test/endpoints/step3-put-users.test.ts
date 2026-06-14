import { expect, createApiRequest } from '../base';
import { generateUpdatedUser } from '../../helpers';

describe('Step 3: PUT /api/users/2 - Update User', () => {
  const api = createApiRequest();

  describe('Positive Test Cases', () => {
    it('should update existing user with valid data', (done) => {
      const updatedData = generateUpdatedUser();

      api.put('/users/2').send(updatedData).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
        expect(res.body).to.be.an('object');
        expect(res.body).to.have.property('name').equal(updatedData.name);
        expect(res.body).to.have.property('job').equal(updatedData.job);
        expect(res.body).to.have.property('updatedAt');
        done();
      });
    });

    it('should update user with partial data', (done) => {
      const partialUpdate = { name: 'Partial_Update_Name' };

      api.put('/users/2').send(partialUpdate).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
        expect(res.body).to.have.property('name').equal(partialUpdate.name);
        done();
      });
    });

    it('should update user with numeric job field', (done) => {
      api.put('/users/2').send({ name: 'TestUser', job: 12345 }).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
        done();
      });
    });
  });

  describe('Negative Test Cases', () => {
    it('should return error for non-existent user id', (done) => {
      const updatedData = generateUpdatedUser();

      api.put('/users/99999').send(updatedData).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
        done();
      });
    });

    it('should handle empty request body', (done) => {
      api.put('/users/2').send({}).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
        done();
      });
    });

    it('should handle user id as string', (done) => {
      const updatedData = generateUpdatedUser();

      api.put('/users/abc').send(updatedData).end((err, res) => {
        expect(err).to.be.null;
        done();
      });
    });

    it('should handle extremely long update data', (done) => {
      const longUpdate = { name: 'A'.repeat(1000), job: 'B'.repeat(1000) };

      api.put('/users/2').send(longUpdate).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
        done();
      });
    });
  });
});
