import { Exact } from '@runmates/shared/common';
import { User } from '@runmates/shared/users';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateUserDto implements Exact<CreateUserDto, User> {
  @IsString()
  @IsOptional()
  name: string;

  @IsString()
  @IsOptional()
  motivation: string;

  @IsString()
  @IsOptional()
  firebaseUid: string;

  @IsString()
  @IsOptional()
  email: string;

  @IsString()
  @IsOptional()
  frequency: string;

  @IsNumber()
  @IsOptional()
  goal: number;
}
