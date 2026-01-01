import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { UserMasterModule } from './Masters/userMaster/userMaster.module';
import { LevelMasterModule } from './Masters/levelMaster/levelMaster.module';
import { ModelMasterModule } from './Masters/modelMaster/modelMaster.module';
import { ColourMasterModule } from './Masters/colourMaster/colourMaster.module';
import { VariantMasterModule } from './Masters/variantMaster/variantMaster.module';
import { NationMasterModule } from './Masters/nationMaster/nationMaster.module';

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
    NationMasterModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  constructor() {
    console.log('Connected to PostgreSQL successfully:', process.env.DB_PASS);
  }
}
