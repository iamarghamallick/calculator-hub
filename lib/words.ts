const names='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ')
const tens='zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ')
export function words(n:number):string{
 if(!Number.isSafeInteger(n))return ''
 if(n<0)return 'minus '+words(-n)
 if(n<20)return names[n]
 for(const [scale,label] of [[10000000,'crore'],[100000,'lakh'],[1000,'thousand'],[100,'hundred']] as const){
 if(n>=scale)return words(Math.floor(n/scale))+' '+label+(n%scale?' '+words(n%scale):'')
 }
 return tens[Math.floor(n/10)]+(n%10?' '+names[n%10]:'')
}
