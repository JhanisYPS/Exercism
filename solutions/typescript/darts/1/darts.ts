const scores = [
  {max:1, value: 10},
  {max:5, value: 5},
  {max:10, value: 1}
  
];
export function calcHypotenuse(a: number, b: number): number {
  return Math.sqrt(a * a + b * b);
}
export function score(x: number, y: number): number {
  const ratio: number = calcHypotenuse(x,y);
  return scores.find((f) => ratio <= f.max)?.value ?? 0;
  
}
