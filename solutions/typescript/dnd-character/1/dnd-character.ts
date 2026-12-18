export function roll() {
  const min:number = 1;
  const max:number = 6;
  
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function compareNumbers(a:number, b:number) {
  return a - b;
}

export class DnDCharacter {
  public strength = DnDCharacter.generateAbilityScore();
  public dexterity = DnDCharacter.generateAbilityScore();
  public constitution = DnDCharacter.generateAbilityScore();
  public intelligence = DnDCharacter.generateAbilityScore();
  public wisdom = DnDCharacter.generateAbilityScore();
  public charisma = DnDCharacter.generateAbilityScore();
  public hitpoints = 10 + DnDCharacter.getModifierFor(this.constitution);
  
  public static generateAbilityScore(): number {
    const dice: number[] = [1,2,3,4].map(()=> roll())
    dice.sort(compareNumbers)
    return dice[0] + dice[1] + dice[2]
  }

  public static getModifierFor(abilityValue: number): number {
    return Math.floor((abilityValue-10)/2)

  }
  
}
