import { Component, OnInit } from '@angular/core';
import { Product } from '../services/product';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
  standalone :true
})
export class Products implements OnInit {

  products : any;
  static id: any;
  
  constructor (private productService : Product){
  }

  ngOnInit() : void{
    this.getAllProducts();
  }

  getAllProducts() : void {
    this.products = this.productService.getAallProducts().subscribe({
      next : resp =>{
        this.products = resp;
      },
      error : err =>{console.log(err);},
    });
  }
  handleDelete(product: any): void {
    let v = confirm("Are you sure?");
    if (v == true){
      this.productService.deleteProduct(product).subscribe({
        next : value =>{
          this.getAllProducts();
        },
        error : err =>{console.log(err);},
      });
    }
  }
}
