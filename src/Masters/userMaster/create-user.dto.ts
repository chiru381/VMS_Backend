import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty()
  UserName: string;

  @ApiProperty()
  Email: string;

  @ApiProperty()
  Mobile: string;

  @ApiProperty()
  Designation: string;

  @ApiProperty()
  Password: string;
}
