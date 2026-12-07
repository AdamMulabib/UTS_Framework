import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';

import { RolePermissionsService } from './role-permissions.service.js';
import { AssignPermissionDto } from './dto/assign-permission.dto.js';

@Controller('role-permissions')
export class RolePermissionsController {
  constructor(
    private readonly rolePermissionsService: RolePermissionsService,
  ) {}

  @Post()
  assignPermission(
    @Body() assignPermissionDto: AssignPermissionDto,
  ) {
    return this.rolePermissionsService.assignPermission(
      assignPermissionDto,
    );
  }

  @Get()
  findAll() {
    return this.rolePermissionsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.rolePermissionsService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.rolePermissionsService.remove(id);
  }
}