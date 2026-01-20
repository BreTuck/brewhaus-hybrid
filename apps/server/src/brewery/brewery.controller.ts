import {
  BreweryDto,
  BreweryRequestDto,
  PaginationQueryDto,
  PaginationResultDto,
  PaginationSearchQueryDto,
} from '@brewhaus/shared';
import { Controller, Get, Query } from '@nestjs/common';
import { BreweryService } from './brewery.service';

@Controller('brewery')
export class BreweryController {
  constructor(private readonly breweryService: BreweryService) {}

  @Get('')
  getBrewery(@Query() query: BreweryRequestDto): Promise<BreweryDto> {
    return this.breweryService.getById(query);
  }

  @Get('list')
  getBreweries(
    @Query() query: PaginationQueryDto,
  ): Promise<PaginationResultDto<BreweryDto>> {
    return this.breweryService.listAll(query);
  }

  @Get('search')
  searchBreweries(
    @Query() query: PaginationSearchQueryDto,
  ): Promise<PaginationResultDto<BreweryDto>> {
    return this.breweryService.searchAll(query);
  }
}
