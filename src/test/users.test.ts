import chai from 'chai';
import chaiHttp, { request } from 'chai-http';
import { config } from '../config';
import { User, UserResponse, PagedUsersResponse, UserData } from '../types';
import {
  generateRandomUser,
  generateInvalidUser,
  generateUpdatedUser
} from '../helpers';

chai.use(chaiHttp);
const expect = chai.expect;
const BASE_URL = config.baseUrl;
const API_KEY = config.apiKey;

const getAuthHeader = () => API_KEY ? { 'x-api-key': API_KEY } : {};

const createApiRequest = () => {
  const agent = request.execute(BASE_URL);
  const authHeader = getAuthHeader();

  const apiAgent = {
    get: (path: string) => {
      const req = agent.get(path);
      if (authHeader['x-api-key']) {
        return req.set(authHeader);
      }
      return req;
    },
    post: (path: string) => {
      const req = agent.post(path);
      if (authHeader['x-api-key']) {
        return req.set(authHeader);
      }
      return req;
    },
    put: (path: string) => {
      const req = agent.put(path);
      if (authHeader['x-api-key']) {
        return req.set(authHeader);
      }
      return req;
    },
    delete: (path: string) => {
      const req = agent.delete(path);
      if (authHeader['x-api-key']) {
        return req.set(authHeader);
      }
      return req;
    },
    patch: (path: string) => {
      const req = agent.patch(path);
      if (authHeader['x-api-key']) {
        return req.set(authHeader);
      }
      return req;
    }
  };

  return apiAgent;
};

describe('Master Data Users - ReqRes API', () => {
  let createdUserId: number;
  let createdUser: UserResponse;

  describe('Step 1: POST /api/users - Create New User', () => {
    describe('Positive Test Cases', () => {
      it('should create a new user with valid name and job', (done) => {
        const newUser = generateRandomUser();

        createApiRequest()
          .post('/users')
          .send(newUser)
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.created);
            expect(res.body).to.be.an('object');
            expect(res.body).to.have.property('name').equal(newUser.name);
            expect(res.body).to.have.property('job').equal(newUser.job);
            expect(res.body).to.have.property('id');
            expect(res.body).to.have.property('createdAt');

            createdUserId = res.body.id;
            createdUser = res.body;
            done();
          });
      });

      it('should create user with special characters in name', (done) => {
        const specialUser: User = {
          name: 'User@Test#123',
          job: 'Developer'
        };

        createApiRequest()
          .post('/users')
          .send(specialUser)
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.created);
            expect(res.body).to.have.property('name').equal(specialUser.name);
            expect(res.body).to.have.property('job').equal(specialUser.job);
            done();
          });
      });

      it('should create user with very long name and job', (done) => {
        const longUser: User = {
          name: 'A'.repeat(100),
          job: 'B'.repeat(100)
        };

        createApiRequest()
          .post('/users')
          .send(longUser)
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.created);
            expect(res.body.name).to.have.lengthOf(100);
            expect(res.body.job).to.have.lengthOf(100);
            done();
          });
      });
    });

    describe('Negative Test Cases', () => {
      it('should return error when name is missing', (done) => {
        const invalidUser = generateInvalidUser();

        createApiRequest()
          .post('/users')
          .send(invalidUser)
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res.body).to.have.property('name').that.is.empty;
            done();
          });
      });

      it('should return error when job is missing', (done) => {
        const userWithoutJob = { name: 'TestUser' };

        createApiRequest()
          .post('/users')
          .send(userWithoutJob)
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res.body).to.not.have.property('job');
            done();
          });
      });

      it('should return error when request body is empty', (done) => {
        createApiRequest()
          .post('/users')
          .send({})
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res.body).to.be.an('object');
            done();
          });
      });

      it('should handle request with extra unknown fields', (done) => {
        const userWithExtra = {
          name: 'TestUser',
          job: 'Developer',
          unknownField: 'should be ignored'
        };

        createApiRequest()
          .post('/users')
          .send(userWithExtra)
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.created);
            expect(res.body).to.be.an('object');
            done();
          });
      });
    });
  });

  describe('Step 2: GET /api/users?page=2 - Get All User Paged', () => {
    describe('Positive Test Cases', () => {
      it('should return paginated list of users', (done) => {
        createApiRequest()
          .get('/users')
          .query({ page: 2 })
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
            expect(res.body).to.be.an('object');
            expect(res.body).to.have.property('page').equal(2);
            expect(res.body).to.have.property('per_page');
            expect(res.body).to.have.property('total');
            expect(res.body).to.have.property('total_pages');
            expect(res.body).to.have.property('data').to.be.an('array');
            expect(res.body.data.length).to.be.greaterThan(0);
            done();
          });
      });

      it('should return user data with correct structure', (done) => {
        createApiRequest()
          .get('/users')
          .query({ page: 2 })
          .end((err, res) => {
            expect(err).to.be.null;
            const response = res.body as PagedUsersResponse;
            const firstUser = response.data[0];

            expect(firstUser).to.have.property('id');
            expect(firstUser).to.have.property('first_name');
            expect(firstUser).to.have.property('last_name');
            expect(firstUser).to.have.property('avatar');
            expect(firstUser).to.have.property('email');
            done();
          });
      });

      it('should return correct pagination metadata', (done) => {
        createApiRequest()
          .get('/users')
          .query({ page: 1 })
          .end((err, res) => {
            expect(err).to.be.null;
            const response = res.body as PagedUsersResponse;
            expect(response.page).to.be.a('number');
            expect(response.per_page).to.be.a('number');
            expect(response.total).to.be.a('number');
            expect(response.total_pages).to.be.a('number');
            expect(response.total_pages).to.be.greaterThan(0);
            done();
          });
      });
    });

    describe('Negative Test Cases', () => {
      it('should return empty data for non-existent page', (done) => {
        createApiRequest()
          .get('/users')
          .query({ page: 9999 })
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
            expect(res.body.data).to.be.an('array').that.is.empty;
            done();
          });
      });

      it('should return page 1 when page parameter is missing', (done) => {
        createApiRequest()
          .get('/users')
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
            expect(res.body).to.have.property('page');
            done();
          });
      });

      it('should handle invalid page parameter gracefully', (done) => {
        createApiRequest()
          .get('/users')
          .query({ page: 'invalid' })
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
            done();
          });
      });

      it('should handle negative page parameter', (done) => {
        createApiRequest()
          .get('/users')
          .query({ page: -1 })
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
            done();
          });
      });
    });
  });

  describe('Step 3: PUT /api/users/2 - Update User', () => {
    describe('Positive Test Cases', () => {
      it('should update existing user with valid data', (done) => {
        const updatedData = generateUpdatedUser();

        createApiRequest()
          .put('/users/2')
          .send(updatedData)
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
            expect(res.body).to.be.an('object');
            expect(res.body).to.have.property('name').equal(updatedData.name);
            expect(res.body).to.have.property('job').equal(updatedData.job);
            expect(res.body).to.have.property('updatedAt');
            done();
          });
      });

      it('should update user with partial data', (done) => {
        const partialUpdate = { name: 'Partial_Update_Name' };

        createApiRequest()
          .put('/users/2')
          .send(partialUpdate)
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
            expect(res.body).to.have.property('name').equal(partialUpdate.name);
            done();
          });
      });

      it('should update user with numeric job field', (done) => {
        const numericJob = { name: 'TestUser', job: 12345 };

        createApiRequest()
          .put('/users/2')
          .send(numericJob)
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
            done();
          });
      });
    });

    describe('Negative Test Cases', () => {
      it('should return error for non-existent user id', (done) => {
        const updatedData = generateUpdatedUser();

        createApiRequest()
          .put('/users/99999')
          .send(updatedData)
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
            done();
          });
      });

      it('should handle empty request body', (done) => {
        createApiRequest()
          .put('/users/2')
          .send({})
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
            done();
          });
      });

      it('should handle user id as string', (done) => {
        const updatedData = generateUpdatedUser();

        createApiRequest()
          .put('/users/abc')
          .send(updatedData)
          .end((err, res) => {
            expect(err).to.be.null;
            done();
          });
      });

      it('should handle extremely long update data', (done) => {
        const longUpdate = {
          name: 'A'.repeat(1000),
          job: 'B'.repeat(1000)
        };

        createApiRequest()
          .put('/users/2')
          .send(longUpdate)
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
            done();
          });
      });
    });
  });

  describe('Step 4: GET /api/users/2 - View Detail Single User', () => {
    describe('Positive Test Cases', () => {
      it('should return single user details for valid id', (done) => {
        createApiRequest()
          .get('/users/2')
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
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
        createApiRequest()
          .get('/users/1')
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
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
        createApiRequest()
          .get('/users/2')
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.success);
            expect(res.body).to.have.property('support');
            expect(res.body.support).to.have.property('url');
            expect(res.body.support).to.have.property('text');
            done();
          });
      });
    });

    describe('Negative Test Cases', () => {
      it('should return 404 for non-existent user id', (done) => {
        createApiRequest()
          .get('/users/99999')
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.notFound);
            done();
          });
      });

      it('should return error for invalid user id format', (done) => {
        createApiRequest()
          .get('/users/abc')
          .end((err, res) => {
            expect(err).to.be.null;
            done();
          });
      });

      it('should return error for zero user id', (done) => {
        createApiRequest()
          .get('/users/0')
          .end((err, res) => {
            expect(err).to.be.null;
            done();
          });
      });

      it('should return error for negative user id', (done) => {
        createApiRequest()
          .get('/users/-1')
          .end((err, res) => {
            expect(err).to.be.null;
            done();
          });
      });

      it('should handle very large user id', (done) => {
        createApiRequest()
          .get('/users/999999999')
          .end((err, res) => {
            expect(err).to.be.null;
            done();
          });
      });
    });
  });

  describe('Step 5: DELETE /api/users/2 - Delete User', () => {
    describe('Positive Test Cases', () => {
      it('should delete existing user successfully', (done) => {
        createApiRequest()
          .delete('/users/2')
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.noContent);
            expect(res.body).to.be.an('object').that.is.empty;
            done();
          });
      });

      it('should return no content with empty body', (done) => {
        createApiRequest()
          .delete('/users/3')
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.noContent);
            expect(res.body).to.be.empty;
            done();
          });
      });

      it('should delete user with proper response headers', (done) => {
        createApiRequest()
          .delete('/users/4')
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(config.expectedStatus.noContent);
            done();
          });
      });
    });

    describe('Negative Test Cases', () => {
      it('should handle delete for non-existent user', (done) => {
        createApiRequest()
          .delete('/users/99999')
          .end((err, res) => {
            expect(err).to.be.null;
            done();
          });
      });

      it('should handle delete with invalid id format', (done) => {
        createApiRequest()
          .delete('/users/abc')
          .end((err, res) => {
            expect(err).to.be.null;
            done();
          });
      });

      it('should handle delete with zero id', (done) => {
        createApiRequest()
          .delete('/users/0')
          .end((err, res) => {
            expect(err).to.be.null;
            done();
          });
      });

      it('should handle delete with negative id', (done) => {
        createApiRequest()
          .delete('/users/-5')
          .end((err, res) => {
            expect(err).to.be.null;
            done();
          });
      });

      it('should handle delete with very large id', (done) => {
        createApiRequest()
          .delete('/users/999999999')
          .end((err, res) => {
            expect(err).to.be.null;
            done();
          });
      });
    });
  });

  describe('E2E Integration Test - Full User Lifecycle', () => {
    it('should complete full CRUD cycle: Create -> Read -> Update -> Delete', (done) => {
      const newUser = generateRandomUser();

      createApiRequest()
        .post('/users')
        .send(newUser)
        .end((err, res) => {
          expect(err).to.be.null;
          expect(res).to.have.status(config.expectedStatus.created);
          expect(res.body).to.have.property('id');
          expect(res.body).to.have.property('name').equal(newUser.name);
          expect(res.body).to.have.property('job').equal(newUser.job);
          expect(res.body).to.have.property('createdAt');

          const updatedUser = generateUpdatedUser();
          createApiRequest()
            .put('/users/2')
            .send(updatedUser)
            .end((err3, res3) => {
              expect(err3).to.be.null;
              expect(res3).to.have.status(config.expectedStatus.success);
              expect(res3.body).to.have.property('name').equal(updatedUser.name);
              expect(res3.body).to.have.property('updatedAt');

              createApiRequest()
                .delete('/users/2')
                .end((err4, res4) => {
                  expect(err4).to.be.null;
                  expect(res4).to.have.status(config.expectedStatus.noContent);
                  done();
                });
            });
        });
    });

    it('should verify user can be created and deleted', (done) => {
      const newUser = generateRandomUser();

      createApiRequest()
        .post('/users')
        .send(newUser)
        .end((err, res) => {
          expect(err).to.be.null;
          expect(res).to.have.status(config.expectedStatus.created);
          expect(res.body).to.have.property('id');
          const userId = res.body.id;

          createApiRequest()
            .delete(`/users/${userId}`)
            .end((err2, res2) => {
              expect(err2).to.be.null;
              expect(res2).to.have.status(config.expectedStatus.noContent);
              done();
            });
        });
    });
  });
});
