export type Product={id:string;owner_id:string;name:string;sku:string|null;price:number|string;stock:number;active:boolean;created_at:string;updated_at:string};
export type Sale={id:string;owner_id:string;total:number|string;created_at:string};
export type SaleItem={id:string;sale_id:string;product_id:string;product_name:string;unit_price:number|string;quantity:number;line_total:number|string};
