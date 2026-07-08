import { Injectable } from '@nestjs/common';
import { CreateLedgerDto } from './dto/create-ledger.dto';
import { UpdateLedgerDto } from './dto/update-ledger.dto';
import { LedgerRepository } from './repository';
import { DataSource } from 'typeorm';
import { Ledger } from './entities/ledger.entity';

@Injectable()
export class LedgerService {
  constructor(
    private ledgerRepository: LedgerRepository,

  ) { }
  async create(createLedgerDto: CreateLedgerDto) {
    console.log(createLedgerDto)

    const order = this.checkOrderExist(createLedgerDto.orderId)
    if (createLedgerDto.payment_status === "FAILED") {

      
         
    }
    if (createLedgerDto.payment_status === "SUCCESS") {
        await this.ledgerRepository.create(createLedgerDto)
    }

    return
     
    
  }



  findAll() {
    return `This action returns all ledger`;
  }

  findOne(id: number) {
    return `This action returns a #${id} ledger`;
  }

  update(id: number, updateLedgerDto: UpdateLedgerDto) {
    return `This action updates a #${id} ledger`;
  }

  remove(id: number) {
    return `This action removes a #${id} ledger`;
  }

  checkOrderExist(orderId){
    return true
  } 


}
