import { Body, Controller, Get, Post, Req } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";
import { Roles } from "./roles.decorator";

@ApiTags("Authentication")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @ApiBearerAuth()
  @Get("me")
  @Roles("SUPER_ADMIN", "FLEET_MANAGER", "DRIVER", "MAINTENANCE_STAFF")
  me(@Req() req: { user: { userId: string; email: string; role: string } }) {
    return this.authService.me(req.user);
  }
}
