import { Injectable } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {
  canActivate(context: Parameters<AuthGuard["canActivate"]>[0]) {
    const request = context.switchToHttp().getRequest<{ url: string }>();
    if (request.url.includes("/api/auth/login")) {
      return true;
    }
    return super.canActivate(context);
  }
}
