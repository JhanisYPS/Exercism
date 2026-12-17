const translate = new Map(
  [
    ["G" , "C"],
    ["C" , "G"],
    ["T" , "A"],
    ["A" , "U"]
  ]
);

export function toRna(DNA: string){
  let RNA: string = ""
  for (const nucleotide of DNA){
    const enzime = translate.get(nucleotide);
    if (enzime === undefined) {
      throw new Error('Invalid input DNA.');
    }
    RNA += enzime
  };
  return RNA
}
