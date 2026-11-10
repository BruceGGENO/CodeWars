export function spinWords(words: string): string {
     return words.split(' ').map(i=>i.length >= 5 ? i.split('').reverse().join('') : i).join(' ')
}