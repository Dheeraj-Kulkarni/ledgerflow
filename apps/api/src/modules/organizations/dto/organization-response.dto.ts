import { ApiProperty } from '@nestjs/swagger';

export class OrganizationResponseDto {
  @ApiProperty({ description: 'Organization UUID', format: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Acme Finance', maxLength: 255 })
  name: string;

  @ApiProperty({ example: 'acme-finance', maxLength: 255 })
  slug: string;

  @ApiProperty({ example: true, default: true })
  isActive: boolean;

  @ApiProperty({ format: 'date-time' })
  createdAt: Date;

  @ApiProperty({ format: 'date-time' })
  updatedAt: Date;
}
