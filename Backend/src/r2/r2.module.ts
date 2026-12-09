import { Global, Module } from '@nestjs/common';
import { R2Service } from './r2.service';
import { MarcaAguaService } from './marca-agua.service';

@Global()
@Module({
  providers: [R2Service, MarcaAguaService],
  exports: [R2Service, MarcaAguaService],
})
export class R2Module {}
