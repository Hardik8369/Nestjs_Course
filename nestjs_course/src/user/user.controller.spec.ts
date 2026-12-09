import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';

describe('UserController', () => {
  let controller: UserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
    }).compile();

    controller = module.get<UserController>(UserController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('filters users by name', () => {
    expect(controller.getUsers('Adrian')).toEqual([{ id: 1, name: 'Adrian' }]);
  });

  it('returns all users when no name is provided', () => {
    expect(controller.getUsers()).toHaveLength(2);
  });
});
