import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { Request } from "express";

type AuthRequest = Request & { rawHeaders?: unknown };

export const RawHeaders = createParamDecorator(
    (data: string, ctx: ExecutionContext) => {
        const request = ctx.switchToHttp().getRequest<AuthRequest>();
        const rawHeaders = request.rawHeaders;
        return rawHeaders;
    }
)