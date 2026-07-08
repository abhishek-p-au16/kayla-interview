import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor() {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);
    if (!token) {
      throw new UnauthorizedException();
    }
    try {
        if (token === "12345678"){
            return true
        }else{
            throw new UnauthorizedException()
        }
    } catch {
      throw new UnauthorizedException();
    }
    
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [ token] = request.headers.authorization?.split(' ') ?? [];
    return  token
  }
}