import { expect, createApiRequest } from '../base';
import { generateRandomUser, generateUpdatedUser } from '../../helpers';
import {
  assertStatusCreated,
  assertStatusSuccess,
  assertStatusNoContent,
  assertUserCreatedResponse,
  assertUserUpdatedResponse
} from '../helpers/assertions';

describe('E2E Integration Test - Full User Lifecycle', () => {
  const api = createApiRequest();

  it('should complete full CRUD', (done) => {
    const newUser = generateRandomUser();

    api.post('/users').send(newUser).end((err, res) => {
      expect(err).to.be.null;
      assertStatusCreated(res);
      assertUserCreatedResponse(res, newUser);

      const updatedUser = generateUpdatedUser();
      api.put('/users/2').send(updatedUser).end((err3, res3) => {
        expect(err3).to.be.null;
        assertStatusSuccess(res3);
        assertUserUpdatedResponse(res3, updatedUser);

        api.delete('/users/2').end((err4, res4) => {
          expect(err4).to.be.null;
          assertStatusNoContent(res4);
          done();
        });
      });
    });
  });

  it('should verify user can be created and deleted', (done) => {
    const newUser = generateRandomUser();

    api.post('/users').send(newUser).end((err, res) => {
      expect(err).to.be.null;
      assertStatusCreated(res);
      expect(res.body).to.have.property('id');
      const userId = res.body.id;

      api.delete(`/users/${userId}`).end((err2, res2) => {
        expect(err2).to.be.null;
        assertStatusNoContent(res2);
        done();
      });
    });
  });
});
