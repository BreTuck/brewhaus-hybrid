import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import {
  BreweryDto,
  BreweryRequestDto,
  PaginationQueryDto,
  PaginationResultDto,
  PaginationSearchQueryDto,
} from '@brewhaus/shared';
import { BREWERY_API_URL } from 'src/util';
import { firstValueFrom } from 'rxjs';
import { calculatePaginationPage } from 'src/util';

@Injectable()
export class BreweryService {
  private listBreweriesUrl: string = `${BREWERY_API_URL}/breweries`;
  private searchBreweriesUrl: string = `${BREWERY_API_URL}/breweries/search?`;

  constructor(private readonly httpService: HttpService) {}

  async getById(query: BreweryRequestDto) {
    const id: string = query.id;
    const response = await firstValueFrom(
      this.httpService.get(`${this.listBreweriesUrl}/${id}`),
    );

    return response.data;
  }

  async listAll(
    query: PaginationQueryDto,
  ): Promise<PaginationResultDto<BreweryDto>> {
    const { skip, take } = query;

    const page = calculatePaginationPage(skip, take);

    const response = await firstValueFrom(
      this.httpService.get(this.listBreweriesUrl, {
        params: {
          page,
          per_page: take + 1,
        },
      }),
    );

    const data = response.data;

    const dataResult: Array<BreweryDto> = data.slice(0, data.length - 1);

    return {
      data: dataResult,
      page: { current: page, hasNext: response.data.length > take },
    };
  }

  async searchAll(
    query: PaginationSearchQueryDto,
  ): Promise<PaginationResultDto<BreweryDto>> {
    const { skip, take, term } = query;

    console.log(`skip: ${skip}`);
    console.log(`take: ${take}`);

    const page = calculatePaginationPage(skip, take);

    console.log(`page: ${page}`);

    const response = await firstValueFrom(
      this.httpService.get(this.searchBreweriesUrl, {
        params: {
          query: term,
          page,
          per_page: take + 1,
        },
      }),
    );

    const data = response.data;

    const dataResult: Array<BreweryDto> = data.slice(0, data.length - 1);

    // console.log(response);

    return {
      data: dataResult,
      page: { current: page, hasNext: response.data.length > take },
    };
  }
}
