import { Controller, Get, Post, Body, Inject } from '@midwayjs/core';
import { Context } from '@midwayjs/koa';
import { DashScopeService } from '../service/dashscope.service';
import { ILogger } from '@midwayjs/logger';

@Controller('/api/dashscope')
export class DashScopeController {
  @Inject()
  ctx: Context;

  constructor(
    private dashscopeService: DashScopeService,
    private logger: ILogger
  ) {}

  @Get('/stream/completion')
  async streamCompletion(@Body('prompt') prompt: string) {
    const ctx = this.ctx as any;
    const { userId, nickname } = ctx.user || { userId: 'unknown', nickname: 'anonymous' };
    this.logger.info(`[DashScope-SSE] 用户${userId}-${nickname}调用，prompt: ${prompt}`);

    ctx.set({
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no'
    });

    try {
      const stream = await this.dashscopeService.streamCompletion(prompt);
      stream.pipe(ctx.res);

      stream.on('end', () => {
        this.logger.info(`[DashScope-SSE] 用户${userId}调用完成`);
      });
    } catch (error) {
      ctx.res.write(`data: ${JSON.stringify({ code: 500, message: error.message })}\n\n`);
      ctx.res.end();
      this.logger.error(`[DashScope-SSE] 用户${userId}调用失败: ${error.message}`);
    }
  }

  @Post('/completion')
  async commonCompletion(@Body('prompt') prompt: string) {
    const ctx = this.ctx as any;
    const { userId, nickname } = ctx.user || { userId: 'unknown', nickname: 'anonymous' };
    this.logger.info(`[DashScope-Common] 用户${userId}-${nickname}调用，prompt: ${prompt}`);

    try {
      const result = await this.dashscopeService.commonCompletion(prompt);
      this.logger.info(`[DashScope-Common] 用户${userId}调用完成`);
      return {
        code: 200,
        message: '调用成功',
        data: result,
        userId
      };
    } catch (error) {
      this.logger.error(`[DashScope-Common] 用户${userId}调用失败: ${error.message}`);
      return {
        code: 500,
        message: error.message,
        userId
      };
    }
  }

  @Get('/user/info')
  async getUserInfo() {
    const ctx = this.ctx as any;
    return {
      code: 200,
      data: ctx.user
    };
  }
}
