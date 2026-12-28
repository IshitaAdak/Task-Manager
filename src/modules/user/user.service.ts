import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';

import { UserDto } from './dto/user.dto.js';
import {hash} from 'bcrypt'
import { PrismaService } from '../../prisma/prisma.service.js';
@Injectable()
export class UserService {
    constructor(private prisma: PrismaService) { }
    
    async createUser(userDto: UserDto) {
        const existedUser = await this.prisma.user.findUnique({ where: { email: userDto.email } })
        if (existedUser) throw new ConflictException('Email is already exist')
        const checkDesignation = await this.prisma.designation.findUnique({ where: { id: userDto.designationId } })
        if (!checkDesignation) throw new ConflictException('Invalid Designation');
        const checkUsername = await this.prisma.user.findUnique({ where: { username: userDto.username } })
        if(checkUsername) throw new ConflictException('user name already exist')
        const hashedPassword=await hash(userDto.password,10)
        return this.prisma.user.create({
            data: {
                email: userDto.email,
                username: userDto.username,
                password: hashedPassword,
                profile: {
                    create: {
                        firstname: userDto.firstname,
                        lastname: userDto.lastname,
                        address: userDto.address,
                        mobile: userDto.mobile,
                        joiningDate: new Date(userDto.joiningDate),
                        designation: {
                            connect: {
                            id:userDto.designationId
                        }
                        }
                }
                }
            },
            select: {
                id:true,
                email: true,
                username: true,
                profile: {
                    select: {
                        designationId: true,
                        firstname: true,
                        lastname: true
                        
                }
                }
            }
})
    }
    
    async changeUserActivity(id: number) {
        const user = await this.prisma.user.findUnique({ where: { id } })
        if(!user) throw new NotFoundException('user not found')
        return this.prisma.user.update({
            where: { id }, data: { isActive: !user.isActive }, select: {
                username:true,isActive:true
            }
    })
    }
}
