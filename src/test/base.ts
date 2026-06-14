import chai from 'chai';
import chaiHttp, { request } from 'chai-http';
import { config } from '../config';

chai.use(chaiHttp);

export const expect = chai.expect;
export const BASE_URL = config.baseUrl;
export const API_KEY = config.apiKey;

export interface ApiRequest {
  get(path: string): any;
  post(path: string): any;
  put(path: string): any;
  delete(path: string): any;
  patch(path: string): any;
}

export const createApiRequest = (): ApiRequest => {
  const agent = request.execute(BASE_URL);
  const authHeader = API_KEY ? { 'x-api-key': API_KEY } : {};

  const apiAgent: ApiRequest = {
    get: (path: string) => {
      const req = agent.get(path);
      return authHeader['x-api-key'] ? req.set(authHeader) : req;
    },
    post: (path: string) => {
      const req = agent.post(path);
      return authHeader['x-api-key'] ? req.set(authHeader) : req;
    },
    put: (path: string) => {
      const req = agent.put(path);
      return authHeader['x-api-key'] ? req.set(authHeader) : req;
    },
    delete: (path: string) => {
      const req = agent.delete(path);
      return authHeader['x-api-key'] ? req.set(authHeader) : req;
    },
    patch: (path: string) => {
      const req = agent.patch(path);
      return authHeader['x-api-key'] ? req.set(authHeader) : req;
    }
  };

  return apiAgent;
};
