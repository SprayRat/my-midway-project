import { MidwayConfig } from '@midwayjs/core';

export default {
  // use for cookie sign key, should change to your own and keep security
  keys: '1775031035141_3819',
  koa: {
    port: 7001,
  },
  cors: {
    origin: process.env.CORS_ALLOW_ORIGIN ? process.env.CORS_ALLOW_ORIGIN.split(',') : ['*'],
    allowMethods: ['GET', 'POST', 'OPTIONS'],
    credentials: true,
    allowHeaders: ['Authorization', 'Content-Type']
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'default_jwt_secret',
    expiresIn: Number(process.env.JWT_EXPIRES) || 7200
  },
  redis: {
    client: {
      host: process.env.REDIS_HOST || '127.0.0.1',
      port: Number(process.env.REDIS_PORT) || 6379,
      password: process.env.REDIS_PASSWORD || '',
      db: 0
    }
  },
  dashscope: {
    apiKey: process.env.DASHSCOPE_API_KEY || 'your-default-api-key',
    appId: process.env.DASHSCOPE_APP_ID || 'your-default-app-id',
    streamUrl: `https://dashscope.aliyuncs.com/api/v1/apps/${process.env.DASHSCOPE_APP_ID || 'your-default-app-id'}/completion`
  },
  logger: {
    level: 'info',
    fileLogName: 'dashscope-api.log',
    enableFile: true,
    enableConsole: true
  }
} as MidwayConfig;
