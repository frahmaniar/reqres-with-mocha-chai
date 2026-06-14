import { expect } from '../base';
import { UserResponse, PagedUsersResponse, UserData } from '../../types';

// ==================== STATUS ASSERTIONS ====================

export const assertStatusCreated = (res: any) => {
  expect(res).to.have.status(201);
};

export const assertStatusSuccess = (res: any) => {
  expect(res).to.have.status(200);
};

export const assertStatusNoContent = (res: any) => {
  expect(res).to.have.status(204);
};

export const assertStatusNotFound = (res: any) => {
  expect(res).to.have.status(404);
};

// ==================== USER RESPONSE ASSERTIONS ====================

export const assertUserCreatedResponse = (res: any, expectedUser?: { name?: string; job?: string }) => {
  expect(res.body).to.be.an('object');
  expect(res.body).to.have.property('id');
  expect(res.body).to.have.property('createdAt');

  if (expectedUser?.name) {
    expect(res.body.name).to.equal(expectedUser.name);
  }
  if (expectedUser?.job) {
    expect(res.body.job).to.equal(expectedUser.job);
  }
};

export const assertUserUpdatedResponse = (res: any, expectedUser?: { name?: string; job?: string }) => {
  expect(res.body).to.be.an('object');
  expect(res.body).to.have.property('updatedAt');

  if (expectedUser?.name) {
    expect(res.body.name).to.equal(expectedUser.name);
  }
  if (expectedUser?.job) {
    expect(res.body.job).to.equal(expectedUser.job);
  }
};

export const assertUserResponse = (res: any) => {
  expect(res.body).to.be.an('object');
  expect(res.body).to.have.property('data');
};

export const assertSingleUserData = (userData: UserData) => {
  expect(userData).to.have.property('id');
  expect(typeof userData.id).to.equal('number');
  expect(userData).to.have.property('first_name');
  expect(typeof userData.first_name).to.equal('string');
  expect(userData).to.have.property('last_name');
  expect(userData).to.have.property('avatar');
  expect(userData).to.have.property('email');
};

// ==================== PAGINATION ASSERTIONS ====================

export const assertPaginatedResponse = (res: any) => {
  expect(res.body).to.be.an('object');
  expect(res.body).to.have.property('page');
  expect(res.body).to.have.property('per_page');
  expect(res.body).to.have.property('total');
  expect(res.body).to.have.property('total_pages');
  expect(res.body).to.have.property('data').to.be.an('array');
};

export const assertPaginationMetadata = (response: PagedUsersResponse) => {
  expect(response.page).to.be.a('number');
  expect(response.per_page).to.be.a('number');
  expect(response.total).to.be.a('number');
  expect(response.total_pages).to.be.a('number');
  expect(response.total_pages).to.be.greaterThan(0);
};

export const assertUserListData = (data: UserData[]) => {
  expect(data).to.be.an('array');
  data.forEach(user => {
    expect(user).to.have.property('id');
    expect(user).to.have.property('first_name');
    expect(user).to.have.property('last_name');
    expect(user).to.have.property('avatar');
    expect(user).to.have.property('email');
  });
};

// ==================== SUPPORT DATA ASSERTIONS ====================

export const assertSupportData = (res: any) => {
  expect(res.body).to.have.property('support');
  expect(res.body.support).to.have.property('url');
  expect(res.body.support).to.have.property('text');
};

// ==================== EMPTY RESPONSE ASSERTIONS ====================

export const assertEmptyBody = (res: any) => {
  expect(res.body).to.be.empty;
};

export const assertEmptyDataArray = (res: any) => {
  expect(res.body.data).to.be.an('array').that.is.empty;
};
