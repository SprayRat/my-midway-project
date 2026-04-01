import { Config } from '@midwayjs/core';
import axios from 'axios';
import { Readable } from 'stream';

export class DashScopeService {
  @Config('dashscope')
  private dashscopeConfig;

  async commonCompletion(prompt: string) {
    try {
      const response = await axios.post(
        `${this.dashscopeConfig.streamUrl}`,
        {
          input: { prompt },
          parameters: {},
          debug: {}
        },
        {
          headers: {
            Authorization: `Bearer ${this.dashscopeConfig.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async streamCompletion(prompt: string): Promise<Readable> {
    try {
      const response = await axios.post(
        `${this.dashscopeConfig.streamUrl}`,
        {
          input: { prompt },
          parameters: {},
          debug: {},
          stream: true
        },
        {
          headers: {
            Authorization: `Bearer ${this.dashscopeConfig.apiKey}`,
            'Content-Type': 'application/json',
            'X-DashScope-SSE': 'enable'
          },
          responseType: 'stream'
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error) {
    let errorMsg = '大模型调用失败';
    if (error.response) {
      errorMsg = error.response.data?.message || errorMsg;
      switch (error.response.status) {
        case 401:
          errorMsg = '阿里云APIKey无效';
          break;
        case 403:
          errorMsg = '大模型调用权限不足';
          break;
        case 429:
          errorMsg = '大模型调用频率超限';
          break;
        case 500:
          errorMsg = '阿里云服务异常';
          break;
      }
    }
    throw new Error(errorMsg);
  }
}
