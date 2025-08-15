import { Company } from "./company";
import { Customers } from "./Customers";
import { InvoiceItem } from "./InvoiceItem";

export class Invoice{
    id!:string;
    company!:Company;
    customers!:Customers;
    item!:InvoiceItem[];
}