import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { AssignPermissionDto } from './dto/assign-permission.dto.js';

@Injectable()
export class RolePermissionsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.rolePermission.findMany({
      include: {
        role: true,
        permission: true,
      },
    });
  }

  async findOne(id: number) {
    const rolePermission =
      await this.prisma.rolePermission.findUnique({
        where: { id },
        include: {
          role: true,
          permission: true,
        },
      });

    if (!rolePermission) {
      throw new NotFoundException(
        `Role Permission with ID ${id} not found`,
      );
    }

    return rolePermission;
  }

  async assignPermission(
    assignPermissionDto: AssignPermissionDto,
  ) {
    const role = await this.prisma.role.findUnique({
      where: { id: assignPermissionDto.roleId },
    });

    if (!role) {
      throw new NotFoundException(
        `Role with ID ${assignPermissionDto.roleId} not found`,
      );
    }

    const permission = await this.prisma.permission.findUnique({
      where: { id: assignPermissionDto.permissionId },
    });

    if (!permission) {
      throw new NotFoundException(
        `Permission with ID ${assignPermissionDto.permissionId} not found`,
      );
    }

    try {
      return await this.prisma.rolePermission.create({
        data: {
          roleId: assignPermissionDto.roleId,
          permissionId: assignPermissionDto.permissionId,
        },
        include: {
          role: true,
          permission: true,
        },
      });
    } catch (error) {
      if (
        error instanceof Error &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'This role already has this permission',
        );
      }

      throw error;
    }
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.rolePermission.delete({
      where: { id },
    });

    return {
      message: 'Permission successfully removed from role',
    };
  }
}