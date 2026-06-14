import { expect, createApiRequest } from '../base';
import { PagedUsersResponse } from '../../types';

describe('Step 2: GET /api/users?page=2 - Get All User Paged', () => {
  const api = createApiRequest();

  describe('Positive Test Cases', () => {
    it('should return paginated list of users', (done) => {
      api.get('/users').query({ page: 2 }).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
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
      api.get('/users').query({ page: 2 }).end((err, res) => {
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
      api.get('/users').query({ page: 1 }).end((err, res) => {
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
      api.get('/users').query({ page: 9999 }).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
        expect(res.body.data).to.be.an('array').that.is.empty;
        done();
      });
    });

    it('should return page 1 when page parameter is missing', (done) => {
      api.get('/users').end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
        expect(res.body).to.have.property('page');
        done();
      });
    });

    it('should handle invalid page parameter gracefully', (done) => {
      api.get('/users').query({ page: 'invalid' }).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
        done();
      });
    });

    it('should handle negative page parameter', (done) => {
      api.get('/users').query({ page: -1 }).end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(200);
        done();
      });
    });
  });
});
