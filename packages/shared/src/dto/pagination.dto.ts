import { Type } from "class-transformer";
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
  MinLength,
} from "class-validator";

export interface PaginationPageMetadata {
  current: number;
  hasNext: boolean;
}

export class PaginationQueryDto {
  @IsNumber()
  @IsOptional()
  @Min(0)
  skip: number = 0;

  @IsNumber()
  @IsOptional()
  @Max(20)
  @Min(0)
  take: number = 20;
}

export class PaginationResultDto<T> {
  data!: Array<T>;
  page!: PaginationPageMetadata;
}

export class PaginationSearchQueryDto extends PaginationQueryDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  term!: string;
}
