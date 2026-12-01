export type Json=null|boolean|number|string|Json[]|{[key:string]:Json|undefined};
type ProductRow={id:string;owner_id:string;name:string;sku:string|null;price:number;stock:number;active:boolean;created_at:string;updated_at:string};
type SaleRow={id:string;owner_id:string;total:number;created_at:string};
type ItemRow={id:string;sale_id:string;owner_id:string;product_id:string;product_name:string;unit_price:number;quantity:number;line_total:number};
type Table<Row,Insert,Update>={Row:Row;Insert:Insert;Update:Update;Relationships:[]};
export type Database={public:{Tables:{
 products:Table<ProductRow,Partial<ProductRow>&Pick<ProductRow,"name"|"price">,Partial<ProductRow>>;
 sales:Table<SaleRow,Partial<SaleRow>&Pick<SaleRow,"owner_id">,Partial<SaleRow>>;
 sale_items:Table<ItemRow,Partial<ItemRow>&Pick<ItemRow,"sale_id"|"product_id"|"product_name"|"unit_price"|"quantity"|"line_total">,Partial<ItemRow>>;
};Views:Record<string,never>;Functions:{register_sale:{Args:{p_items:Json};Returns:string}};Enums:Record<string,never>;CompositeTypes:Record<string,never>}};
