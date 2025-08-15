import { Component, Input } from '@angular/core';

import {InvoiceItemComponent} from "../invoice-item/invoice-item";
import { InvoiceItem } from '../../model/InvoiceItem';

@Component({
  selector: 'invoice-detail',
  imports: [InvoiceItemComponent],
  templateUrl: './invoice-detail.html',

})
export class InvoiceDetail {
  @Input() items!: InvoiceItem[]
}
