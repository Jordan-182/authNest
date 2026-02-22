import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsString({ message: 'Le nom doit être une chaîne de caractères' })
  @IsNotEmpty({ message: 'Le nom est requis' })
  @MinLength(3, { message: 'Le nom doit contenir au moins 3 caractères' })
  @MaxLength(20, {
    message: 'Le nom ne peut pas contenir plus de 20 caractères',
  })
  name: string;

  @IsEmail({}, { message: 'Le mail est invalide' })
  @IsNotEmpty({ message: 'Le mail est requis' })
  email: string;

  @IsNotEmpty({ message: 'Le mot de passe est requis' })
  @IsString({ message: 'Le mot de passe doit être une chaine de caractères' })
  @MinLength(8, {
    message: 'Le mot de passe doit contenir au moins 8 caractères',
  })
  @MaxLength(20, {
    message: 'Le mot de passe ne peut pas contenir plus de 20 caractères',
  })
  password: string;

  @IsString({ message: 'Le rôle doit être une chaine de caractères' })
  @IsNotEmpty({ message: 'Le rôle est requis' })
  @IsOptional()
  @IsEnum(['admin', 'user'], { message: 'Le rôle est invalide' })
  role?: 'admin' | 'user';
}
