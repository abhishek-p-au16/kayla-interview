import { isNotEmpty, IsNotEmpty } from "class-validator"
import { OneToOne } from "typeorm"

export class CreateLedgerDto {
    
        @IsNotEmpty()
        amount!:number

        @IsNotEmpty()
        userId!:number

        @IsNotEmpty()
        payment_status!:string

        @IsNotEmpty()
        orderId!:string

      
}
