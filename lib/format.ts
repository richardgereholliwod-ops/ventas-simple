const MONEY_PATTERN=new RegExp("^[0-9]{1,10}([.,][0-9]{1,2})?$");
export function centsFromDecimal(value:string|number):bigint{
 const normalized=String(value).replace(",",".");
 if(!MONEY_PATTERN.test(normalized))throw new Error("Precio inválido");
 const parts=normalized.split(".");
 return BigInt(parts[0])*100n+BigInt((parts[1]??"").padEnd(2,"0"));
}
export function formatCents(cents:bigint):string{return "S/ "+new Intl.NumberFormat("es-PE",{maximumFractionDigits:0}).format(cents/100n)+","+String(cents%100n).padStart(2,"0")}
export function formatPen(value:string|number):string{try{return formatCents(centsFromDecimal(value))}catch{return "S/ 0,00"}}
export function addMoney(values:(string|number)[]):bigint{return values.reduce((sum,value)=>{try{return sum+centsFromDecimal(value)}catch{return sum}},0n)}
export function formatDate(value:string):string{return new Intl.DateTimeFormat("es-PE",{dateStyle:"medium",timeStyle:"short",timeZone:"America/Lima"}).format(new Date(value))}
