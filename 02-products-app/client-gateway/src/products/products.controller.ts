import { Controller, Delete, Get, Inject, Param, Patch, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { PRODUCT_SERVICE } from 'src/config';

@Controller('products')
export class ProductsController {
  constructor(@Inject(PRODUCT_SERVICE) private readonly productsClient: ClientProxy) {
    
  }

  @Post()
  createProduct(){
    return 'Crea un producto';
  }
  
  @Get()
  findProducts(){
    return this.productsClient.send({cmd:'finda_all_products'}, {})
  }
  
  @Get(':id')
  findOneProduct(@Param('id') id: string){
    return `Esta funcion regresa un producto con el id ${id}`;
  }
  
  @Delete(':id')
  deleteOneProduct(@Param('id') id: string){
    return `Esta funcion elimina un producto con el id ${id}`;
  }
  
  @Patch(':id')
  patchProduct(@Param('id') id: string){
    return `Esta funcion actualiza un producto con el id ${id}`;
  }

}
