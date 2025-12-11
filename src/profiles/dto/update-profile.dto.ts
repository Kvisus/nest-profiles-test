import { ApiProperty } from '@nestjs/swagger';
import { createZodDto } from 'nestjs-zod';
import { UpdateProfileSchema } from './update-profile.schema';

export class UpdateProfileDto extends createZodDto(UpdateProfileSchema) {
  @ApiProperty({
    description: 'The name of the profile',
    example: 'John Doe',
  })
  name: string;

  @ApiProperty({
    description: 'The description of the profile',
    example: 'John Doe is a software engineer',
  })
  description: string;
}
