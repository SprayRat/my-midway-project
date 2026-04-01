import { Middleware, IMiddleware } from '@midwayjs/core';
import { Context, NextFunction } from '@midwayjs/koa';
import { JwtService } from '@midwayjs/jwt';

@Middleware()
export class AuthMiddleware implements IMiddleware<Context, NextFunction> {
  constructor(private jwtService: JwtService) {}

  resolve() {
    return async (ctx: Context, next: NextFunction) => {
      const authHeader = ctx.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        ctx.status = 401;
        ctx.body = { code: 401, message: '未授权，缺少Token' };
        return;
      }

      const token = authHeader.split(' ')[1];
      try {
        const secret = process.env.JWT_SECRET || 'default_jwt_secret';
        const payload = await this.jwtService.verify(token, secret as any);
        const user = (payload as any);

        (ctx as any).user = {
          userId: user.userId,
          nickname: user.nickname || 'anonymous',
          role: user.role || 'user'
        };

        await next();
      } catch (error) {
        ctx.status = 401;
        ctx.body = { code: 401, message: 'Token无效或已过期' };
      }
    };
  }
}


