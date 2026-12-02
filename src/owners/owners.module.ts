import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Owner } from './entities/owner.entity';
import { OwnersController } from './owners.controller';
import { OwnersService } from './services/owners.service';
import { OwnersRepository } from './repositories/owners.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Owner])],
  controllers: [OwnersController],
  providers: [OwnersService, OwnersRepository],
})
export class OwnersModule {}
