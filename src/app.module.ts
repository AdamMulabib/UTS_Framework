import { Module } from '@nestjs/common';

import { MembersModule } from './members/members.module.js';
import { TrainersModule } from './trainers/trainers.module.js';
import { MembershipPlansModule } from './membership-plans/membership-plans.module.js';
import { MembershipsModule } from './memberships/memberships.module.js';
import { TrainingSessionsModule } from './training-sessions/training-sessions.module.js';
import { SessionParticipantsModule } from './session-participants/session-participants.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { RolesModule } from './roles/roles.module.js';
import { PermissionsModule } from './permissions/permissions.module.js';
import { UserRolesModule } from './user-roles/user-roles.module.js';
import { RolePermissionsModule } from './role-permissions/role-permissions.module.js';
import { AuthModule } from './auth/auth.module.js';



@Module({
  imports: [
    PrismaModule,
    MembersModule,
    TrainersModule,
    MembershipPlansModule,
    MembershipsModule,
    TrainingSessionsModule,
    SessionParticipantsModule,
    RolesModule,
    PermissionsModule,
    UserRolesModule,
    RolePermissionsModule,
    AuthModule,
  ],
})
export class AppModule {}