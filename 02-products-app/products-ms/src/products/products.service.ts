import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { PrismaService } from "src/prisma.service";
import { PaginationDto } from "src/common/dto";
import { NotFoundError } from "rxjs";
import { number } from "joi";

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    const product = await this.prisma.product.create({
      data: createProductDto,
    });

    return product;
  }

  async findAll(paginationDto: PaginationDto) {
    const { page, limit } = paginationDto;

    const totalPages = await this.prisma.product.count({
      where: { available: true },
    });
    const lasPage = Math.ceil(totalPages / limit);

    return {
      data: await this.prisma.product.findMany({
        skip: (page - 1) * limit,
        take: limit,
        where: { available: true },
      }),
      meta: {
        total: totalPages,
        page: page,
        lasPage: lasPage,
      },
    };
  }

  async findOne(id: number) {
    const producto = await this.prisma.product.findFirst({
      where: { id: id, available: true },
    });

    if (!producto) {
      throw new NotFoundException(`Elemento no encontrado con el id ${id}`);
    }

    return producto;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
   
    const {id: _, ...data} = updateProductDto
   
    await this.findOne(id);

    return this.prisma.product.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    // return this.prisma.product.delete({
    //   where: { id },
    // });

    const product = await this.prisma.product.update({
      where: { id },
      data: {
        available: false,
      },
    });

    return product;
  }
}
