import { Middleware, IMiddleware } from '@midwayjs/core';
import { Context, NextFunction } from '@midwayjs/koa';
import { RedisService } from '@midwayjs/redis';

@Middleware()
export class RateLimitMiddleware implements IMiddleware<Context, NextFunction> {
  constructor(private redisService: RedisService) {}

  resolve() {
    return async (ctx: Context, next: NextFunction) => {
      const user = (ctx as any).user || {};
      const userId = user.userId;
      if (!userId) {
        ctx.status = 401;
        ctx.body = { code: 401, message: '未授权，无法进行限流校验' };
        return;
      }

      const limitKey = `dashscope:limit:${userId}`;
      const limitCount = 10;
      const expireTime = 60;

      const currentCount = await this.redisService.incr(limitKey);
      if (currentCount === 1) {
        await this.redisService.expire(limitKey, expireTime);
      }

      if (currentCount > limitCount) {
        ctx.status = 429;
        ctx.body = { code: 429, message: '调用过于频繁，请1分钟后再试' };
        return;
      }

      await next();
    };
  }
}


