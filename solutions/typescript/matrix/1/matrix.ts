export class Matrix  {
  matrix: string[]
  elements_norm: number[][]
  constructor(str: string) {
    this.matrix = str.split("\n")
    const lines_norm = this.matrix.map((numbers) => numbers.split(" "));
    this.elements_norm = lines_norm.map((line) => line.map((num)=>Number(num)));
    
  };

  get rows(): Array<number[]> {

    return this.elements_norm;
  };

  get columns(): Array<number[]> {
    let columns_array = [];
    for (let pos in this.elements_norm){
      columns_array.push(
        this.rows.map((linha) => linha[Number(pos)]));
    }
    return columns_array
  };
}
