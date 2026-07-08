
import { Order } from "src/modules/orders/entities/order.entity";
import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

enum ledgertype {
  CREDIT = "credit",
  DEBIT = "debit"
}
@Entity('ledgers')
export class Ledger {
  @PrimaryGeneratedColumn()
  id!: number

  @Column()
  amount!: number

  @Column()
  userId!: number

  @Column({
    type: "enum",
    enum: ledgertype
  })
  type!: ledgertype

  @Column()
  previous_balance !: number

  @Column()
  current_balance!: number

  // @OneToOne(() => Order)
  // @JoinColumn()
  // orders!: Order

}
