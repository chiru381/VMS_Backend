import { ApiProperty } from '@nestjs/swagger';

export class CreateStateDto {
  @ApiProperty({ example: 'Andhra Pradesh' })
  StateName: string;

  @ApiProperty({ example: 1 })
  NationID: number;

  @ApiProperty({ default: true, required: false })
  IsActive?: boolean;
}
