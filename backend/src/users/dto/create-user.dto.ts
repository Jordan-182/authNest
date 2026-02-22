import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Le nom doit être une chaîne de caractères' })
  @IsNotEmpty({ message: 'Le nom est requis' })
  @MinLength(3, { message: 'Le nom doit contenir au moins 3 caractères' })
  @MaxLength(20, {
    message: 'Le nom ne peut pas contenir plus de 20 caractères',
  })
  name: string;

  @IsNotEmpty({ message: 'Le mot de passe est requis' })
  @MinLength(8, {
    message: 'Le mot de passe doit contenir au moins 8 caractères',
  })
  @MaxLength(20, {
    message: 'Le mot de passe ne peut pas contenir plus de 20 caractères',
  })
  password: string;

  @IsEmail({}, { message: 'Le mail est invalide' })
  @IsNotEmpty({ message: 'Le mail est requis' })
  email: string;

  @IsOptional()
  @IsEnum(['admin', 'user'], { message: 'Le rôle est invalide' })
  role?: 'admin' | 'user';
}
