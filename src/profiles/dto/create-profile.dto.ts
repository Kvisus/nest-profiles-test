import { ApiProperty } from '@nestjs/swagger';
import { createZodDto } from 'nestjs-zod';
import { CreateProfileSchema } from './create-profile.schema';

export class CreateProfileDto extends createZodDto(CreateProfileSchema) {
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
