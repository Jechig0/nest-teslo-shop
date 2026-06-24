import { Injectable, CanActivate, ExecutionContext, BadRequestException, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { Request } from 'express';

type AuthUser = { roles?: string[]; fullName?: string } | null;
type AuthRequest = Request & { user?: AuthUser };

@Injectable()
export class UserRoleGuard implements CanActivate {

  constructor(
    private readonly reflector: Reflector,
  ) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {

    const validRoles: string[] = this.reflector.get<string[]>('roles', context.getHandler()) ?? [];

    if (validRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<AuthRequest>();
    const user = request.user;

    if (!user) {
      throw new BadRequestException('User not found in request');
    }

    const roles = Array.isArray(user.roles) ? user.roles : [];

    for (const role of roles) {
      if (validRoles.includes(role)) {
        return true;
      }
    }

    throw new ForbiddenException(`User ${user.fullName ?? 'unknown'} does not have the required roles: [${validRoles}]`);
  }
}