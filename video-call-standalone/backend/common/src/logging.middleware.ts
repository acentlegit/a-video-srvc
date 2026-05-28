import { Injectable, Logger, NestMiddleware } from "@nestjs/common";

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  private readonly logger = new Logger("HTTP");

  use(
    req: { method: string; originalUrl: string },
    _res: unknown,
    next: () => void
  ) {
    this.logger.log(`${req.method} ${req.originalUrl}`);
    next();
  }
}
