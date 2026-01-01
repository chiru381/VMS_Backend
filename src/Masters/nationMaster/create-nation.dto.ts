import { ApiProperty } from '@nestjs/swagger';

export class CreateNationDto {
  @ApiProperty()
  NationName: string;

  @ApiProperty({ default: true, required: false })
  IsActive?: boolean;

  @ApiProperty({ default: 'Active', required: false })
  Status?: string;
}
