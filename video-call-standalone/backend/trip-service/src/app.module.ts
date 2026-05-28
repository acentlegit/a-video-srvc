import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { APP_FILTER } from "@nestjs/core";
import { JwtModule } from "@nestjs/jwt";
import {
  GlobalHttpExceptionFilter,
  JwtApiGuard,
  LoggingMiddleware
} from "@fms/backend-common";
import { TripController } from "./trip.controller";
import { TripService } from "./trip.service";

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET ?? "replace-me"
    })
  ],
  controllers: [TripController],
  providers: [
    JwtApiGuard,
    TripService,
    {
      provide: APP_FILTER,
      useClass: GlobalHttpExceptionFilter
    }
  ]
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggingMiddleware).forRoutes("*");
  }
}
