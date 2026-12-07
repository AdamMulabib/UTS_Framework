import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { AssignRoleDto } from './dto/assign-role.dto.js';

@Injectable()
export class UserRolesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.userRole.findMany({
      include: {
        user: true,
        role: true,
      },
    });
  }

  async findOne(id: number) {
    const userRole = await this.prisma.userRole.findUnique({
      where: { id },
      include: {
        user: true,
        role: true,
      },
    });

    if (!userRole) {
      throw new NotFoundException(
        `User Role with ID ${id} not found`,
      );
    }

    return userRole;
  }

  async assignRole(assignRoleDto: AssignRoleDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: assignRoleDto.userId },
    });

    if (!user) {
      throw new NotFoundException(
        `User with ID ${assignRoleDto.userId} not found`,
      );
    }

    const role = await this.prisma.role.findUnique({
      where: { id: assignRoleDto.roleId },
    });

    if (!role) {
      throw new NotFoundException(
        `Role with ID ${assignRoleDto.roleId} not found`,
      );
    }

    try {
      return await this.prisma.userRole.create({
        data: {
          userId: assignRoleDto.userId,
          roleId: assignRoleDto.roleId,
        },
        include: {
          user: true,
          role: true,
        },
      });
    } catch (error) {
      if (
        error instanceof Error &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'This user already has this role',
        );
      }

      throw error;
    }
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.userRole.delete({
      where: { id },
    });

    return {
      message: 'Role successfully removed from user',
    };
  }
}