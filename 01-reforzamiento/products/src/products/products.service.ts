import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { v4 as Uuid4 } from 'uuid'  

@Injectable()
export class ProductsService {

  private  products: Product[] = []; 

  create(createProductDto: CreateProductDto) {

    const { name,descripcion,price } = createProductDto

    const newProduct = new Product(
      Uuid4(),
      name,
      descripcion,
      price
    )

    this.products.push(newProduct)

    return newProduct;
  }

  findAll() {
    return this.products;
  }

  findOne(id: string) {
    const producto = this.products.find(product => product.id === id);

    if (!producto){
      throw new NotFoundException('Producto no encontrado')
    }

    return producto
  }

  update(id: string, updateProductDto: UpdateProductDto) {
    
    const {id:_, name,descripcion, price} = updateProductDto
    
    const producto = this.findOne(id)


    producto.updateWith({name,descripcion, price})

    return producto
  }

  remove(id: string) {

    this.findOne(id)

    this.products = this.products.filter(product => product.id !== id)

    return `Producto con id ${id} eliminado`;
  }
}
