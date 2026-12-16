export function isLeap(year: number) {
  const divisible_4 = year % 4 === 0 && year % 100 !== 0
  const divisible_400_100 = year % 100 === 0 && year % 400 === 0
  
  if (divisible_4){
    return true
  } 
  else if (divisible_400_100){
    return true
  }
  else {
    return false
  }
}
