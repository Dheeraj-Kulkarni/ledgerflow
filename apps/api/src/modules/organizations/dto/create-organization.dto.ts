import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length, Matches } from 'class-validator';

export class CreateOrganizationDto {
  @ApiProperty({
    description: 'Organization name',
    example: 'Acme Finance',
    minLength: 2,
    maxLength: 120,
  })
  @IsString()
  @Length(2, 120)
  name: string;

  @ApiProperty({
    description: 'Lowercase URL-friendly organization slug',
    example: 'acme-finance',
    minLength: 2,
    maxLength: 120,
    pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$',
  })
  @IsString()
  @Length(2, 120)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  slug: string;
}
