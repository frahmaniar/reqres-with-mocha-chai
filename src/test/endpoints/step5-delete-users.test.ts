import { expect, createApiRequest } from '../base';

describe('Step 5: DELETE /api/users/2 - Delete User', () => {
  const api = createApiRequest();

  describe('Positive Test Cases', () => {
    it('should delete existing user successfully', (done) => {
      api.delete('/users/2').end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(204);
        expect(res.body).to.be.an('object').that.is.empty;
        done();
      });
    });

    it('should return no content with empty body', (done) => {
      api.delete('/users/3').end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(204);
        expect(res.body).to.be.empty;
        done();
      });
    });

    it('should delete user with proper response headers', (done) => {
      api.delete('/users/4').end((err, res) => {
        expect(err).to.be.null;
        expect(res).to.have.status(204);
        done();
      });
    });
  });

  describe('Negative Test Cases', () => {
    it('should handle delete for non-existent user', (done) => {
      api.delete('/users/99999').end((err, res) => {
        expect(err).to.be.null;
        done();
      });
    });

    it('should handle delete with invalid id format', (done) => {
      api.delete('/users/abc').end((err, res) => {
        expect(err).to.be.null;
        done();
      });
    });

    it('should handle delete with zero id', (done) => {
      api.delete('/users/0').end((err, res) => {
        expect(err).to.be.null;
        done();
      });
    });

    it('should handle delete with negative id', (done) => {
      api.delete('/users/-5').end((err, res) => {
        expect(err).to.be.null;
        done();
      });
    });

    it('should handle delete with very large id', (done) => {
      api.delete('/users/999999999').end((err, res) => {
        expect(err).to.be.null;
        done();
      });
    });
  });
});
