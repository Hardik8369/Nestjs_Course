import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Body,
    Query,
    Param,
    ParseIntPipe,
    UseGuards,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserService } from './user.service';
import { RoleGuard } from '../guards/role.guard';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get()
    getUsers(@Query('name') name: string): unknown {
        return this.userService.findALLUsers(name);
    }

    @Get(':id')
    getUserById(@Param('id', ParseIntPipe) id: number) {
        return this.userService.findOne(id);
    }

    @Post()
    createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
    }

    @Put(':id')
    updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
        return this.userService.updateUser(Number(id), updateUserDto);
    }

    // DELETE /user/1 -> 401 -> ROLE: ADMIN -> GO THROUGH
    @Delete(':id')
    @UseGuards(RoleGuard)
    deleteUser(@Param('id') id: string) {
        return this.userService.deleteUser(Number(id));
    }
}