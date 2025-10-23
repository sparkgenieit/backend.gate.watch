import { IsIn, IsString } from 'class-validator';

export class UpdateVisitorDto {
  @IsString()
  @IsIn(['allowed','denied'])
  status!: 'allowed' | 'denied';
}
