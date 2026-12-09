import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { LoggerService } from './user.logger';

export interface User {
    id: number;
    name: string;
    email: string;
}

@Injectable()
export class UserService {
    constructor(private readonly logger: LoggerService) {}

    private users: User[] = [
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Doe', email: 'jane@example.com' },
    ];

    findALLUsers(name: string = '') {
        this.logger.log('Finding all users');

        return this.users.filter((user) =>
            user.name.toLowerCase().includes(name.toLowerCase()),
        );
    }

    findOne(id: number) {
        const user = this.users.find((user) => user.id === id);

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return user;
    }

    createUser(dto: CreateUserDto) {
        this.logger.log('Creating user');

        const nextId = this.users.length
            ? Math.max(...this.users.map((user) => user.id)) + 1
            : 1;

        const newUser: User = { id: nextId, ...dto };
        this.users.push(newUser);

        return newUser;
    }

    updateUser(id: number, dto: UpdateUserDto) {
        this.logger.log(`Updating user ${id}`);

        const index = this.users.findIndex((user) => user.id === id);
        if (index === -1) {
            throw new NotFoundException('User not found');
        }

        this.users[index] = { ...this.users[index], ...dto };

        return this.users[index];
    }

    deleteUser(id: number) {
        this.logger.log(`Deleting user ${id}`);

        const index = this.users.findIndex((user) => user.id === id);
        if (index === -1) {
            throw new NotFoundException('User not found');
        }

        const [deleted] = this.users.splice(index, 1);

        return deleted;
    }
}