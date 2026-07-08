import { Ledger } from "src/modules/ledger/entities/ledger.entity"
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm"


@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id!: number

  @Column()
  amount!: number

  @Column()
  userId!: number

    @Column()
  transactionId!: number


  @Column()
  previous_balance !: number

  @Column()
  current_balance!: number

  @OneToOne(() =>Ledger)
  ledger!:Ledger

//   @OneToOne(()=>Payment)
//   payment!:Payment

}