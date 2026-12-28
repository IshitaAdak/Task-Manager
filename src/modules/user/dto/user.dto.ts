import { ApiProperty } from "@nestjs/swagger";
import { IsDateString, IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, Min } from "class-validator";

export class UserDto {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({ example: 'abir@gmail.com' })
  email: string;
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'ABIR' })
  username: string;
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: '1234' })
  password: string;
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Abir' })
  firstname: string;
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Chatterjee' })
  lastname: string;
  @IsString()
  @IsOptional()
  @ApiProperty({ example: 'M.G Road' })
  address?: string;
  @IsString()
  @IsOptional()
  @ApiProperty({ example: '9874561230' })
  mobile?: string;
  @IsDateString()
  @IsNotEmpty()
  @ApiProperty({ example: '2026-12-12' })
  joiningDate: string;
  @IsInt()
  @Min(1)
  @ApiProperty({ example: 1 })
  designationId: number;
}