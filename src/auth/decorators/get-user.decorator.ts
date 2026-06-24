import { createParamDecorator, ExecutionContext, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";

type AuthRequest = Request & { user?: unknown };

export const GetUser = createParamDecorator(
  (data: string, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<AuthRequest>();
    const user = request.user;

    if (!user) {
      throw new InternalServerErrorException('User not found in request');
    }

    return (!data)
      ? user
      : (user as Record<string, unknown>)[data];
  }
);