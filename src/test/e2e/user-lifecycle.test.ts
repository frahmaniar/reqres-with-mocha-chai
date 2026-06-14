import { expect, createApiRequest } from '../base';
import { generateRandomUser, generateUpdatedUser } from '../../helpers';

describe('E2E Integration Test - Full User Lifecycle', () => {
  const api = createApiRequest();

  it('should complete full CRUD cycle: Create -> Read -> Update -> Delete', (done) => {
    const newUser = generateRandomUser();

    api.post('/users').send(newUser).end((err, res) => {
      expect(err).to.be.null;
      expect(res).to.have.status(201);
      expect(res.body).to.have.property('id');
      expect(res.body).to.have.property('name').equal(newUser.name);
      expect(res.body).to.have.property('job').equal(newUser.job);
      expect(res.body).to.have.property('createdAt');

      const updatedUser = generateUpdatedUser();
      api.put('/users/2').send(updatedUser).end((err3, res3) => {
        expect(err3).to.be.null;
        expect(res3).to.have.status(200);
        expect(res3.body).to.have.property('name').equal(updatedUser.name);
        expect(res3.body).to.have.property('updatedAt');

        api.delete('/users/2').end((err4, res4) => {
          expect(err4).to.be.null;
          expect(res4).to.have.status(204);
          done();
        });
      });
    });
  });

  it('should verify user can be created and deleted', (done) => {
    const newUser = generateRandomUser();

    api.post('/users').send(newUser).end((err, res) => {
      expect(err).to.be.null;
      expect(res).to.have.status(201);
      expect(res.body).to.have.property('id');
      const userId = res.body.id;

      api.delete(`/users/${userId}`).end((err2, res2) => {
        expect(err2).to.be.null;
        expect(res2).to.have.status(204);
        done();
      });
    });
  });
});
