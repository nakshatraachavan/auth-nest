import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client'; 
import { Prisma } from '@prisma/client/extension';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
    
    // Create an instance of PrismaClient
    private readonly prisma = new PrismaClient();

    async onModuleInit() {
        // Connect to the database
        await this.prisma.$connect();
    }
    
    // Add this hook to gracefully shut down the connection
    async onModuleDestroy() {
        await this.prisma.$disconnect();
    }
}