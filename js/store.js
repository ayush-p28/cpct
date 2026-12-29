const KEY='cpct-v1';
const blank=()=>({lang:'en',theme:'',progress:{},exam:null,results:[]});
export function load(){try{return {...blank(),...JSON.parse(localStorage.getItem(KEY))}}catch{return blank()}}
export function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}}
