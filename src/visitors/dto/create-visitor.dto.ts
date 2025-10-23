import { IsNotEmpty, IsString } from 'class-validator';

export class CreateVisitorDto {
  @IsString() @IsNotEmpty()
  name!: string;

  @IsString() @IsNotEmpty()
  phone!: string;

  @IsString() @IsNotEmpty()
  flat!: string;
}
