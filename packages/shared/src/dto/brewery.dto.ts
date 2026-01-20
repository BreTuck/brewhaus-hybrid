import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class BreweryDto {
  @IsNotEmpty()
  @IsString()
  id!: string;

  @IsNotEmpty()
  @IsString()
  name!: string;

  @IsNotEmpty()
  @IsString()
  brewery_type!: string;

  @IsString()
  address_1?: string;

  @IsString()
  address_2?: string;

  @IsString()
  address_3?: string;

  @IsString()
  city!: string;

  @IsString()
  state_province!: string;

  @IsString()
  postal_code!: string;

  @IsString()
  country!: string;

  @IsNumber()
  longitude?: number;

  @IsNumber()
  latitude?: number;

  @IsString()
  phone?: string;

  @IsString()
  website_url?: string;

  @IsNotEmpty()
  @IsString()
  state!: string;

  @IsString()
  street?: string;
}

export class BreweryRequestDto {
  @IsNotEmpty()
  @IsString()
  id: string;
}
