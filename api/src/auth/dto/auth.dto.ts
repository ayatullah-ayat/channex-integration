import { IsString } from 'class-validator';

export class RegisterDto {
  @IsString()
  readonly name: string;

  @IsString()
  readonly email: string;

  @IsString()
  readonly password: string;
}

export class LoginDto {
  @IsString()
  readonly email: string;

  @IsString()
  readonly password: string;
}

export class RefreshDto {
  @IsString()
  readonly refreshToken: string;
}