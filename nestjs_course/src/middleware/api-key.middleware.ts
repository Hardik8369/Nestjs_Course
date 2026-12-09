import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class ApiKeyMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next:NextFunction) {
    const apiKey = req.headers['x-api-key-123'];
    if(apiKey !== 'secret-key-123') {
      throw new UnauthorizedException('Invaid API key')
    }
    
    next();
  }
}
