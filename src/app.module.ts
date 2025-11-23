import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { UserMasterModule } from './userMaster/userMaster.module';
import { LevelMasterModule } from './levelMaster/levelMaster.module';
import { ModelMasterModule } from './modelMaster/modelMaster.module';
import { ColourMasterModule } from './colourMaster/colourMaster.module';
import { VariantMasterModule } from './variantMaster/variantMaster.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    //PostgreSQL connection
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || 'your_password_here',
      database: process.env.DB_NAME || 'nestjs_db',
      autoLoadEntities: true,
      synchronize: true,
      logging: true,
    }),
    UserMasterModule,
    LevelMasterModule,
    ModelMasterModule,
    ColourMasterModule,
    VariantMasterModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  constructor() {
    console.log('Connected to PostgreSQL successfully:', process.env.DB_PASS);
  }
}
