import { User } from '../types';

export const generateRandomUser = (): User => {
  const randomId = Math.floor(Math.random() * 10000);
  return {
    name: `User_${randomId}`,
    job: `Engineer_${randomId}`
  };
};

export const generateInvalidUser = (): Partial<User> => {
  return {
    name: '',
    job: ''
  };
};

export const generateUpdatedUser = (): Partial<User> => {
  const randomId = Math.floor(Math.random() * 10000);
  return {
    name: `Updated_User_${randomId}`,
    job: `Updated_Job_${randomId}`
  };
};
