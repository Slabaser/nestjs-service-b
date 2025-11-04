import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject('MATH_SERVICE') private client: ClientProxy,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('sum')
  async getSum(): Promise<number> {
    console.log(
      '--- service-b: "sum" request sent to service-a (awaiting response) ---',
    );

    const numbers = [10, 5, 20];

    const result = await lastValueFrom(
      this.client.send<number>({ cmd: 'sum' }, numbers),
    );

    console.log(
      '--- service-b: Response received from service-a:',
      result,
      '---',
    );

    return result;
  }
}
