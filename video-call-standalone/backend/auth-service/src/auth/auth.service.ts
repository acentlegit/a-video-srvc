import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { LoginDto } from "./dto/login.dto";

const demoUsers = [
  {
    id: "usr-super-admin",
    email: "admin@fleet.local",
    password: "Admin123!",
    role: "SUPER_ADMIN"
  },
  {
    id: "usr-manager",
    email: "manager@fleet.local",
    password: "Manager123!",
    role: "FLEET_MANAGER"
  },
  {
    id: "usr-driver",
    email: "driver@fleet.local",
    password: "Driver123!",
    role: "DRIVER"
  },
  {
    id: "usr-maintenance",
    email: "maintenance@fleet.local",
    password: "Maintenance123!",
    role: "MAINTENANCE_STAFF"
  }
];

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  login(dto: LoginDto) {
    const user = demoUsers.find(
      (candidate) =>
        candidate.email.toLowerCase() === dto.email.toLowerCase() &&
        candidate.password === dto.password
    );

    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role
    };

    return {
      accessToken: this.jwtService.sign(payload),
      tokenType: "Bearer",
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    };
  }

  me(user: { userId: string; email: string; role: string }) {
    return user;
  }
}
