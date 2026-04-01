import { Inject, Controller, Post, Body, Config } from '@midwayjs/core';
import { Context } from '@midwayjs/koa';
import axios from 'axios';

@Controller('/aliyuncs')
export class AliyuncsController {
  @Inject()
  ctx: Context;

  @Config('dashscope')
  dashscopeConfig;

  @Post('/completion')
  async completion(@Body() body: { input: any; parameters: any }) {
    const url = `https://dashscope.aliyuncs.com/api/v1/apps/${this.dashscopeConfig.appId}/completion`;
    const headers = {
      'Authorization': `Bearer ${this.dashscopeConfig.apiKey}`,
      'Content-Type': 'application/json',
      'X-DashScope-SSE': 'enable',
    };

    try {
      const response = await axios.post(url, body, { headers });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }
}
