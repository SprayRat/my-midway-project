import { MidwayConfig } from '@midwayjs/core';

export default {
  // use for cookie sign key, should change to your own and keep security
  keys: '1775031035141_3819',
  koa: {
    port: 7001,
  },
  dashscope: {
    apiKey: process.env.DASHSCOPE_API_KEY || 'your-default-api-key',
    appId: process.env.DASHSCOPE_APP_ID || 'your-default-app-id',
  },
} as MidwayConfig;
