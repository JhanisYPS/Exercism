const regExp =  new RegExp(/[a-z]/g);
export function isPangram(frase: string){
  const fraseNorm = frase.toLowerCase();
  const listNorm = new Set(fraseNorm.match(regExp));
  const result = listNorm.size === 26;
  return result ;
}
