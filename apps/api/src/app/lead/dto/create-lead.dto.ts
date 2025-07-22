import { IsEmail, IsOptional, IsString } from 'class-validator';
import { Lead } from '@runmates/shared/leads';
import { Exact } from '@runmates/shared/common';

export class CreateLeadDto implements Exact<CreateLeadDto, Lead> {
  @IsString()
  @IsOptional()
  name: string;

  @IsEmail()
  email: string;
}
