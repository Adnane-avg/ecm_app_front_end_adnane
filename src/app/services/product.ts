import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Product {
  products = [
      {id : 1 ,name:"computer" , price : 2300 , selected : true},
      {id : 2 ,name:"printer" , price : 1200 , selected : false},
      {id : 3 ,name:"smartphone" , price : 800 , selected : true},
      {id : 4 ,name:"tablet" , price : 900 , selected : false},
   ]

  constructor(private http: HttpClient) {}

  getAallProducts(): Observable<any> { 
    return this.http.get('http://localhost:8082/products');
  }

  deleteProduct(product: any): Observable<any> {
    return this.http.delete('http://localhost:8082/products/' + product.id);
  }
}
