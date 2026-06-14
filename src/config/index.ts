import dotenv from 'dotenv';
dotenv.config();

export const config = {
  baseUrl: process.env.BASE_URL || 'https://reqres.in/api',
  apiKey: process.env.REQRES_API_KEY || '',
  timeout: 30000,
  expectedStatus: {
    success: 200,
    created: 201,
    noContent: 204,
    notFound: 404,
    badRequest: 400,
    serverError: 500,
    unauthorized: 401
  }
};
