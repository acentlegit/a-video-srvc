import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { JwtApiGuard } from "@fms/backend-common";
import { NotificationService } from "./notification.service";
import { CreateAlertDto } from "./dto/create-alert.dto";

@ApiTags("Alerts")
@ApiBearerAuth()
@UseGuards(JwtApiGuard)
@Controller("alerts")
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Get()
  list() {
    return this.notificationService.list();
  }

  @Post()
  create(@Body() alert: CreateAlertDto) {
    return this.notificationService.create({
      ...alert,
      createdAt: alert.createdAt ?? new Date().toISOString(),
      id: alert.id ?? `alert-${crypto.randomUUID()}`
    });
  }
}
