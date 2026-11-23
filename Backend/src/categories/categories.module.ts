import { Module } from '@nestjs/common';
import { CategoriesController } from './categories.controller';
import { CategoriesService } from './categories.service';
import { CategoriasDestaqueService } from './categorias-destaque.service';
import { ClassificacaoService } from './classificacao.service';

@Module({
  controllers: [CategoriesController],
  providers: [CategoriesService, CategoriasDestaqueService, ClassificacaoService],
  exports: [ClassificacaoService],
})
export class CategoriesModule {}
