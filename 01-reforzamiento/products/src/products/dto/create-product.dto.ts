import { IsNumber, IsString,IsOptional } from "class-validator"
import { Type } from "class-transformer"

export class CreateProductDto {
    
    @IsString()
    name:string;
    @IsString()
    @IsOptional()
    descripcion:string;
    @IsNumber()
    @Type( () => Number )
    price:number;

}
