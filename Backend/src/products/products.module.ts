import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { ComplementosService } from './complementos.service';
import { FeedController } from './feed.controller';

@Module({
  controllers: [ProductsController, FeedController],
  providers: [ProductsService, ComplementosService],
})
export class ProductsModule {}
