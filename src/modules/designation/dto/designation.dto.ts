import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, Length } from "class-validator";

export class DesignationDto { 
    @IsString() @IsNotEmpty() @Length(2, 15) @ApiProperty({ example:"HR"})
name:string
}