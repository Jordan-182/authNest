import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { DatabaseService } from 'src/database/database.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role, User } from './entities/user.entity';

const SALT_ROUNDS = 10;

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}

  async create(createUser: CreateUserDto): Promise<User> {
    const hashedPassword = await bcrypt.hash(createUser.password, SALT_ROUNDS);
    return this.databaseService.user.create({
      data: {
        name: createUser.name,
        password: hashedPassword,
        email: createUser.email,
        role: (createUser.role?.toUpperCase() as Role) ?? 'USER',
      },
    });
  }

  findAll(role?: string): Promise<User[]> {
    if (role) {
      return this.databaseService.user.findMany({
        where: {
          role: role.toUpperCase() as Role,
        },
      });
    }
    return this.databaseService.user.findMany();
  }

  findOne(id: number): Promise<User | null> {
    return this.databaseService.user.findUnique({
      where: {
        id,
      },
    });
  }

  findByEmail(email: string): Promise<User | null> {
    return this.databaseService.user.findUnique({
      where: {
        email,
      },
    });
  }

  async update(id: number, updateUser: UpdateUserDto): Promise<User> {
    const password = updateUser.password as string | undefined;
    const role = updateUser.role as 'admin' | 'user' | undefined;

    const hashedPassword = password
      ? await bcrypt.hash(password, SALT_ROUNDS)
      : undefined;

    return this.databaseService.user.update({
      where: { id },
      data: {
        name: updateUser.name as string | undefined,
        email: updateUser.email as string | undefined,
        ...(hashedPassword && { password: hashedPassword }),
        ...(role && { role: role.toUpperCase() as Role }),
      },
    });
  }

  remove(id: number): Promise<User> {
    return this.databaseService.user.delete({
      where: { id },
    });
  }

  async verifyPassword(
    plainPassword: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }
}
