import { Component, Input } from '@angular/core';
import { Customers } from '../../model/Customers';

@Component({
  selector: 'customers-view',
  imports: [],
  templateUrl: './customers-view.html',
  
})
export class CustomersView {
   @Input() customers!:Customers
}
