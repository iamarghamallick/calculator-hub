export const dynamic='force-static'
export default function manifest(){return {name:'Calculator Hub',short_name:'Calc Hub',display:'standalone',start_url:'/',background_color:'#10213e',theme_color:'#10213e',icons:[192,512].map(n=>({src:'/icon'+n+'.png',sizes:n+'x'+n,type:'image/png'}))}}
