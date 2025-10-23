// src/flat-owners/flat-owners.dto.ts
import { IsNotEmpty, IsOptional, IsString, IsEmail } from 'class-validator';

export class CreateFlatOwnerDto {
  @IsOptional() @IsString() block?: string;
  @IsNotEmpty() @IsString() flatNumber!: string;

  @IsNotEmpty() @IsString() ownerName!: string;
  @IsNotEmpty() @IsString() ownerPhone!: string;
  @IsOptional() @IsEmail() ownerEmail?: string | null;
}

export class UpdateFlatOwnerDto {
  @IsOptional() @IsString() block?: string;
  @IsOptional() @IsString() flatNumber?: string;

  @IsOptional() @IsString() ownerName?: string;
  @IsOptional() @IsString() ownerPhone?: string;
  @IsOptional() @IsEmail() ownerEmail?: string | null;
}

export type FlatOwnerRow = {
  id: number;
  block: string | null;
  flatNumber: string;
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string | null;
  createdAt: string;  // ISO from Flat.createdAt
  updatedAt: string;  // ISO from Flat.updatedAt
};
