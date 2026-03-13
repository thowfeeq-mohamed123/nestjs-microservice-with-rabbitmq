import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();

    const { method, url } = req;
    const start = Date.now();

    return next.handle().pipe(
      tap(() => {
        const responseTime = Date.now() - start;

        this.logger.log(
          `${method} ${url}`,
          JSON.stringify({
            success: true,
            method,
            url,
            responseTime: `${responseTime}ms`,
            timestamp: new Date().toISOString(),
          }),
        );
      }),
    );
  }
}
