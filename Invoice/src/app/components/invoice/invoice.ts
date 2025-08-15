import { Component, OnInit } from '@angular/core';
import { InvoiceService } from '../../services/invoice';
import { Invoice } from '../../model/Invoice';
import { CompanyView } from "../company-view/company-view";
import { CustomersView } from "../customers-view/customers-view";
import { InvoiceDetail } from "../invoice-detail/invoice-detail";


@Component({
  selector: 'app-invoice',
  templateUrl: './invoice.html',
  imports: [CompanyView, CustomersView, InvoiceDetail],
})
export class InvoiceComponent implements OnInit {
  invoice!: Invoice;

  constructor(private service: InvoiceService) {}

  ngOnInit(): void {
    this.invoice = this.service.getInvoice();
  }
}
export { Invoice };

