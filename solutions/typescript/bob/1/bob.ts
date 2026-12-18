export function hey(message: string): string {
  message=message.trim()
  switch(true){
    case message.endsWith("?") && message === message.toUpperCase() && message.toUpperCase() !== message.toLowerCase():
      return "Calm down, I know what I'm doing!"
      break;
    case message.endsWith("?"):
      return 'Sure.';
      break;
    case message === message.toUpperCase() && message.toUpperCase() !== message.toLowerCase():
      return 'Whoa, chill out!'
      break;
    case message === "":
      return "Fine. Be that way!"
      break;
    default:
      return "Whatever." 
    
  }
}
