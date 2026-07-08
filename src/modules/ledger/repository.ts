import { InjectRepository } from "@nestjs/typeorm";
import { Ledger } from "./entities/ledger.entity";
import { DataSource, Repository } from "typeorm";
import { CreateLedgerDto } from "./dto/create-ledger.dto";

import { BadRequestException } from "@nestjs/common";


export class LedgerRepository {
    constructor(
        @InjectRepository(Ledger)
        private dataSource: DataSource,
        private readonly repository: Repository<Ledger>
    ) { }
    async create(createLedgerDto: CreateLedgerDto) {
        console.log(createLedgerDto, "dto")
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const savedLedger = await queryRunner.manager.save(Ledger, createLedgerDto);
            console.log(savedLedger,"savedledger")
            await queryRunner.commitTransaction();
            return savedLedger;
        } catch (err) {
            await queryRunner.rollbackTransaction();
            throw new BadRequestException('Failed to create order and ledger');
        } finally {
            await queryRunner.release();
        }
    }




}