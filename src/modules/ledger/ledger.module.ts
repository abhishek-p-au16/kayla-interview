import { Module } from '@nestjs/common';
import { LedgerService } from './ledger.service';
import { LedgerController } from './ledger.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ledger } from './entities/ledger.entity';
import { LedgerRepository } from './repository';
import { Repository } from 'typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([Ledger])],
  controllers: [LedgerController],
  providers: [LedgerService,LedgerRepository,Repository],
})
export class LedgerModule {}
