----------------------------------------------------------------------
DATE: MM/DD/YY

CHALLENGE NAME:

DESCRIPTION:

NOTES:

QUESTIONS:

PARAMETERS AND RETURN:
- Parameters: [Input name and type]
- Return: [Expected output and type]

EXAMPLES:
- [Input] → [Expected output]
- [Input] → [Expected output]
- [Input] → [Expected output]


SOLUTION:

ALTERNATIVE/S:

----------------------------------------------------------------------
DATE: 12/24/26

CHALLENGE NAME: Sum of Odd Cubed Numbers

DESCRIPTION: Find the sum of the odd numbers within an array, after cubing the initial integers. 
The function should return undefined if any of the values aren't numbers.

NOTES:

QUESTIONS:

PARAMETERS AND RETURN:
- Parameters: Array (arr) of integers
- Return: Undefined or Integer sum of odd numbers in array

EXAMPLES:
- cubeOdd([1, 2, 3, 4]), 28
- cubeOdd([-3,-2,2,3]), 0
- cubeOdd(["a",12,9,"z",42]), undefined


SOLUTION:

function cubeOdd(arr) {
  let total = 0

  for (const value of arr) {
    if (typeof value !== 'number') {
      return undefined
    }

    if (value % 2 !== 0) {
      total += value ** 3
    }
  }

  return total
}


ALTERNATIVE/S:

----------------------------------------------------------------------
DATE: 12/23/26

CHALLENGE NAME: Vowel One

DESCRIPTION: Write a function that takes a string and outputs a strings of 1's and 0's where vowels become 1's and non-vowels become 0's.

All non-vowels including non alpha characters (spaces,commas etc.) should be included.

NOTES:

QUESTIONS:
- I'm assuming AEIOU only are vowels. 
- Casing of input string?

PARAMETERS AND RETURN:
- Parameters: String - text that needs to be encoded
- Return: String - encoded to challenge standards

EXAMPLES:
- vowelOne( "abceios" ), "1001110"
- vowelOne( "aeiou, abc" ), "1111100100"

SOLUTION: 
function vowelOne(s){
  const chars = s.toLowerCase().split('')
  for(let i = 0; i < chars.length; i++){
    const currChar = chars[i]
    if (currChar === 'a' || currChar === 'e' || currChar === 'i' || currChar === 'o' || currChar === 'u'){
      chars[i] = 1
    } else {
      chars[i] = 0
    }
  }
return chars.join("")
}

ALTERNATIVE/S:

----------------------------------------------------------------------
DATE: 12/22/26

CHALLENGE NAME: The Sticky Boba Straw

DESCRIPTION: You are given a starting straw width and a list of bobas representing the sizes of the pearls in your cup. 
You drink the pearls sequentially from the list (starting at index 0).

Here are the rules:
- If a boba's size is less than or equal to the current straw width, it passes through successfully.
- Every time a boba successfully passes through, it leaves a sticky residue that reduces the straw's width by 1.
- If a boba's size is strictly greater than the current straw width, it gets stuck! You cannot drink any more bobas.


NOTES:

QUESTIONS:

PARAMETERS AND RETURN:
- Parameters: Integer (Straw Width), Array (Bubble Size)
- Return: Integer -- total number of bobas drank before the straw got clogged (or cup finished).

EXAMPLES:
- bobasDrunk(5, [2, 2, 4, 1]), 2


SOLUTION:

function bobasDrunk(width,bobas) {
  let currWidth = width
  let bobasDrank = 0
  for (let boba of bobas){
    if(boba > currWidth){
      return bobasDrank
    }
    else {
      currWidth--
      bobasDrank++
    }
  }
  return bobasDrank
}

ALTERNATIVE/S:

----------------------------------------------------------------------
DATE: 12/18/26

CHALLENGE NAME: Find Count of Most Frequent Item in an Array

DESCRIPTION: Complete the function to find the count of the most frequent item of an array. You can assume that input is an array of integers. For an empty array return 0

NOTES:

QUESTIONS:
- What happens if no duplicates?

PARAMETERS AND RETURN:
- Parameters: Array - (collection)
- Return: Integer -  Number of occurrences of the most common number in array

EXAMPLES:
- collection([3, -1, -1, -1, 2, 3, -1, 3, -1, 2, 4, 9, 3]), 5
- collection([]), 0

SOLUTION:
function mostFrequentItemCount(collection) {
  const counts = {}
  let maxCount = 0

  for (const item of collection) {
    counts[item] = (counts[item] ?? 0) + 1
    maxCount = Math.max(maxCount, counts[item])
  }

  return maxCount
}

ALTERNATIVE/S:
- Build object with count, iterate and check occurances compared against max seen

----------------------------------------------------------------------
DATE: 12/17/26

CHALLENGE NAME: Digits explosion

DESCRIPTION: Given a string made of digits [0-9], return a string where each digit is repeated a number of times equals to its value.

NOTES:

QUESTIONS:

PARAMETERS AND RETURN:
- Parameters: [Input name and type]
- Return: [Expected output and type]

EXAMPLES:
explode("312"),"333122"
explode("102269"),"12222666666999999999"

SOLUTION:
function explode(s) {
  const nums = []
  for (let i = 0; i < s.length; i++){
    const currNum = s[i]
    for (let j = currNum; j > 0; j--){
      nums.push(currNum)
    }
  }
  return nums.join("")
}

ALTERNATIVE/S:

----------------------------------------------------------------------
DATE: 12/16/26

CHALLENGE NAME: Count the number of JavaScript developers coming from Europe

DESCRIPTION: You will be given an array of objects (hashes in ruby) representing data about developers who have signed up to attend the coding meetup that you are organising for the first time.

Your task is to return the number of JavaScript developers coming from Europe.

NOTES: 

QUESTIONS:

PARAMETERS AND RETURN:
- Parameters: Array of Objects (list)
- Return: Integer - count of JavaScript developers from Europe

SOLUTION:
function countDevelopers(list) {
  let validDeveloperCount = 0
  for(let i = 0; i < list.length; i++){
    const currDeveloper = list[i]    
    if(currDeveloper.continent === 'Europe' && currDeveloper.language === 'JavaScript'){
      validDeveloperCount++
    }
  }
  return validDeveloperCount
}

ALTERNATIVE/S:
- Use a built in filter or reduce method for readability

----------------------------------------------------------------------
DATE: 12/08/26

CHALLENGE NAME: Break camelCase

DESCRIPTION: Complete the solution so that the function will break up camel casing, using a space between words.

NOTES: Check casing of first character, establish case, Iterate through each character in string, 
once a character is a different case, push a space and then that char to an array, return joined array

QUESTIONS:

PARAMETERS AND RETURN:
- Parameters: [Input name and type]
- Return: [Expected output and type]

EXAMPLES:
- breakCamelCase("camelCasing"),"camel Casing" // camel case exists
- breakCamelCase("identifier"),"identifier" // no came case exists
- breakCamelCase(""),"" // no text exists

SOLUTION:

function breakCamelCase(str){
  // Empty input
  if(str.length === 0) {
    return ""
  }

  const characters = []
  
  for (let i = 0; i < str.length; i++){
    const currChar = str[i]
    const charIsLowerCase = currChar === currChar.toLowerCase() // True-False
    if (charIsLowerCase){
      characters.push(currChar)
    } else {
      characters.push(" ")
      characters.push(currChar)
    }
  }
  return characters.join("")
}


ALTERNATIVE/S:

----------------------------------------------------------------------
DATE: 12/04/26

CHALLENGE NAME: Tribonacci Sequence

DESCRIPTION: Create a fibonacci function that given a signature array/list, returns the first n elements - signature included 
of the so seeded sequence. Signature will always contain 3 numbers; n will always be a non-negative number; 
if n == 0, then return an empty array and be ready for anything else which is not clearly specified ;)

NOTES:

QUESTIONS:

PARAMETERS AND RETURN:
- Parameters: Array (signature)
- Return: Array with first n numbers of "tribonacci" sequence

EXAMPLES:
- tribonacci([1,1,1], 10) // First example signature
- tribonacci([0,0,1], 10) // Different starting signature
- tribonacci([0,1,1], 10) // Another starting signature
- tribonacci([1,1,1], 0)  // Zero-length output
- tribonacci([1,1,1], 1)  // Output shorter than signature
- tribonacci([1,1,1], 3)  // Output exactly signature length
- tribonacci([1,1,1], 4)  // Generate exactly one new element


SOLUTION:

function tribonacci(signature,n){
  const sequence = [...signature]
  for(let i = 3; i < n ; i++){
    sequence.push((sequence[i-3] + sequence[i-2] + sequence[i-1]))
  }
  return sequence.slice(0,n)
  }

ALTERNATIVE/S:

----------------------------------------------------------------------
DATE: 12/03/26

CHALLENGE NAME: Find the unique number

DESCRIPTION: There is an array with some numbers. All numbers are equal except for one. Try to find it! It’s guaranteed that array contains at least 3 numbers.

NOTES: 
- can i just have 3 pointers, and move forward the furthest right? 
- my thoughts are rather than counting everything and comparing. 
- Just find the first time a number doesn't match.
- Better solution is just finding the common number, and returning non-matching number once found
QUESTIONS:

PARAMETERS AND RETURN:
- Parameters: Array (arr)
- Return: Integer (uniqueNumber)

EXAMPLES:
             
- findUniq([ 1, 1, 1, 2, 1, 1 ]), 2
- findUniq([ 0, 0, 0.55, 0, 0 ]), 0.55


SOLUTION:
// Just find  the common number, iterate through original array and return number that doesn't match
function findUniq(arr){
  const commonNum = arr[0] === arr[1] ? arr[0] : arr[2]
  for (let i = 0; i < arr.length; i++){
    if (arr[i] !== commonNum ){
      return arr[i]
    }
  }
}

ALTERNATIVE/S:
// Explicitly compare
function findUniq(arr){
  // creater LCR pointers
  let left = 0
  let center = 1
  let right = 2
 
  while (right < arr.length){
    //  Left & Center match, Different number seen (on Right)
    if (arr[left] === arr[center] && arr[left] !== arr[right]){
      return arr[right]
    }
    //  Center & Right match, Different number seen (on Left),
    else if (arr[left] !== arr[center] && arr[center] === arr[right]){
      return arr[left]
    }
    // Left & Right match, Different number seen (in Center)
    else if (arr[left] !== arr[center] && arr[right] !== arr[center]){
      return arr[center]
    }
    // All 3 Equal, move forward right pointer
     else {  
      right++
    }
  }
}


----------------------------------------------------------------------
DATE: 12/02/26

CHALLENGE NAME: Find Screen Size

DESCRIPTION: Cheesy Cheeseman just got a new monitor! He is happy with it, but he just discovered that his old desktop wallpaper no longer fits. He wants to find a new wallpaper, but does not know which size wallpaper he should be looking for, and alas, he just threw out the new monitor's box. Luckily he remembers the width and the aspect ratio of the monitor from when Bob Mortimer sold it to him. Can you help Cheesy out?

NOTES:

QUESTIONS:

PARAMETERS AND RETURN:
- Parameters: Integer (width) , String (ratio) as "WIDTH:HEIGHT"
- Return:  String "Screen Dimensions" as WidthXHeight

EXAMPLES:
- findScreenHeight(1024,"4:3"), "1024x768"
- findScreenHeight(1280,"16:9"), "1280x720"
- findScreenHeight(3840,"32:9"), "3840x1080"


SOLUTION:

ALTERNATIVE/S:

----------------------------------------------------------------------
DATE: 12/01/26

CHALLENGE NAME: Your order, please

DESCRIPTION: Your task is to sort a given string. Each word in the string will contain a single number. 
This number is the position the word should have in the result.

Note: Numbers can be from 1 to 9. So 1 will be the first word (not 0).

If the input string is empty, return an empty string. The words in the input String will only contain valid consecutive numbers.

NOTES:
- String will contain words that contain a number in them. 
- Use that number as the place / order of the word in the returned string
- Can i just pass through and look for order of numbers?
- then just place the words in the correct order

QUESTIONS:
- Am I to assume there will be no skipped numbers?

PARAMETERS AND RETURN:
- Parameters: String (words)
- Return: String in the correct order outlined by challenge description.

EXAMPLES:
- order("is2 Thi1s T4est 3a"), "Thi1s is2 3a T4est"
- order("4of Fo1r pe6ople g3ood th5e the2"), "Fo1r the2 g3ood 4of th5e pe6ople"
- order(""), ""


SOLUTION:

function order(words){
  // return if input empty
  if (words.length === 0){
    return ""
  }
  
  const splitWords = words.split(' ')
  const orderedWords = []
  
  // Determine order numbers appear in string
  const numOrder = [] 
  for (let i = 0; i < words.length; i++){
    const currentNumber = Number(words[i])
  // Push numbers only
    if (currentNumber >= 1 && currentNumber <= 9 ){
      numOrder.push(currentNumber)
    }
  }

  // Assign words to proper index
  for (let i = 0; i < numOrder.length; i++){
    const correctIndex = numOrder[i] - 1
    orderedWords[correctIndex] = splitWords[i]
  }

  return orderedWords.join(" ")
}


ALTERNATIVE/S:

----------------------------------------------------------------------
DATE: 11/25/26

CHALLENGE NAME: Unique In Order

DESCRIPTION: Implement the function unique_in_order which takes as argument a sequence and returns a list of 
items without any elements with the same value next to each other and preserving the original order of elements.

NOTES:
- I  think i'd just put 2 pointers and iterate both.
- if next pointer does not equal left, push left to array and jump both ahead.
- need to make sure first char makes it to list.
- actually this isn't needed, I can just compare to the last characater in unique array

QUESTIONS:


PARAMETERS AND RETURN:
- Parameters: Iterable (iterable)
- Return: Array of items without any elements with the same value next to each other 

EXAMPLES:         
- uniqueInOrder('AAAABBBCCDAABBB'), ['A', 'B', 'C', 'D', 'A', 'B']
- uniqueInOrder('A'), ['A']
- uniqueInOrder('ABBCcAD'), ['A', 'B', 'C', 'c', 'A', 'D']
- uniqueInOrder([1,2,2,3,3]), [1,2,3]

SOLUTION:
function uniqueInOrder(iterable){
  const uniqueChars = []
  
  for (const char of iterable){
    if (uniqueChars.length === 0 || char !== uniqueChars.at(-1)){
      uniqueChars.push(char)
    }
  }
  return uniqueChars
  }


ALTERNATIVE/S:
- Use 2 pointers and compare left and right

----------------------------------------------------------------------
DATE: 11/23/26

CHALLENGE NAME: Detect Pangram

DESCRIPTION: A pangram is a sentence that contains every single letter of the alphabet at least once. 
For example, the sentence "The quick brown fox jumps over the lazy dog" is a pangram, 
because it uses the letters A-Z at least once (case is irrelevant). 
Given a string, detect whether or not it is a pangram. 
Return True if it is, False if not. 
Ignore numbers and punctuation.

NOTES:
- make sure string is single case
- iterate over string, add to set 
- handle spaces and other characters
- check set size

QUESTIONS:
Return data type - String or Boolean?

PARAMETERS AND RETURN:
- Parameters: String (sentence)
- Return: Boolean 

EXAMPLES:
- isPangram("The quick brown fox jumps over the lazy dog"), true // (A-Z used. Case sensitive)
- isPangram("THE quick brown fox jumps over the lazy dog"), true // (A-Z used. Case insensitive)
- isPangram(""), false // Empty String, no chars used
- isPangram("abc") false // Not all letters used


SOLUTION:
function isPangram(sentence){
  const seenLetters = new Set()
  for (const char of sentence.toLowerCase()){
    if (char >= 'a' && char <= 'z'){
      seenLetters.add(char)
    }
    
  }
  return seenLetters.size === 26
}


ALTERNATIVE/S:


----------------------------------------------------------------------
DATE: 11/20/26

CHALLENGE NAME: Persistent Bugger

DESCRIPTION: Write a function, persistence, that takes in a positive parameter num and returns its multiplicative persistence, 
which is the number of times you must multiply the digits in num until you reach a single digit.

NOTES:


QUESTIONS:
- Type of number given ? (ex. int) or do I need to check input?


PARAMETERS AND RETURN:
- Parameters: Number (positive)
- Return: Number - multiplicative persistence (# of times you must mulitply the digits in num until you reach a single digit)

EXAMPLES:
- persistence(39), 3 // (3*9 = 27, 2*7 = 14, 1*4 = 4 and 4 has only one digit, there are 3 multiplications)
- persistence(999), 4 // (9*9*9 = 729, 7*2*9 = 126, 1*2*6 = 12, 1*2 = 2, there are 4 multiplications)
- persistence(4), 0 // (4 is a single digit number, there is no multiplication)


SOLUTION:

function multiplyDigits(num) {
  return [...String(num)].reduce((product, digit) => product * Number(digit), 1)
}

function persistence(num) {
  let currentNum = num
  let numOfMultiplications = 0

  while (currentNum >= 10) {
    currentNum = multiplyDigits(currentNum)
    numOfMultiplications++
  }

  return numOfMultiplications
}

ALTERNATIVE/S:

----------------------------------------------------------------------
DATE: 11/19/26

CHALLENGE NAME: Take a Ten Minutes Walk

DESCRIPTION: You live in the city of Cartesia where all roads are laid out in a perfect grid. 
You arrived ten minutes too early to an appointment, so you decided to take the opportunity to go for a short walk. 
The city provides its citizens with a Walk Generating App on their phones -- everytime you press the button it sends you 
an array of one-letter strings representing directions to walk (eg. ['n', 's', 'w', 'e']). 
You always walk only a single block for each letter (direction) and you know it takes you one minute to traverse one city block, 
so create a function that will return true if the walk the app gives you will take you exactly ten minutes 
(you don't want to be early or late!) and will, of course, return you to your starting point. Return false otherwise.

NOTES:
- I would think to get back to where you started, North and South would need to even out, as would East and west.
- if the guide gives 10N, thats actually a 20 min walk bc you need to go back
- Start is 0,0. 
- Every N increases Y by 1, and every S decreases Y by 1
- Every E increases X by 1, and every W decreaess X by 1
- so for this to be true, total length of walk input would need to be exactly 10.

QUESTIONS:
- Is casing of input going to be consistent?
- Will I get any unexpected characters?

PARAMETERS AND RETURN:
- Parameters: Array (walk) Single char strings indicating direction
- Return: Boolean indicating wheter or not walk takes exactly 10 mins.

EXAMPLES:
// Make it back to appointment on time
- isValidWalk(['n','n','n','n','n','s','s','s','s','s']),true  // Length of 10, arrive back at appointment on time
// Make it back to appointment at wrong time
- isValidWalk(['n','s']),false // Length of 2, Return to appointment too Early
- isValidWalk(['n','n','n','n','n','n','s','s','s','s','s','s']),false // Length > 10, return to appointment too late
// Don't make it back to appointment at all.
- isValidWalk(['n','n','n','n','n','n','n','n','n','n']),false // Length of 10, woudn't ever get back to appointment.
- isValidWalk(['n','n','n','n','n','n','n','n','n','n','n']),false // Length of >10, woudn't ever get back to appointment.

SOLUTION:
const WALK_MINUTES = 10

function isValidWalk(walk) {
  // check if walk is valid length of 10
  if (walk.length != WALK_MINUTES)  {
    return false
  }
  // check if we can make it back to appointment in time
  let xOffset = 0
  let yOffset = 0

  for (const direction of walk){
    if (direction === 'n'){
      yOffset++
    } else if (direction === 's'){
      yOffset--
    }
    if (direction === 'e'){
      xOffset++
    } else if (direction === 'w'){
      xOffset--
    }
  }
  return xOffset === 0 && yOffset === 0
}


ALTERNATIVE/S:

----------------------------------------------------------------------
DATE: 11/18/26

CHALLENGE NAME: Replace With Alphabet Position

DESCRIPTION: In this kata you are required to, given a string, replace every letter with its position in the alphabet.

If anything in the text isn't a letter, ignore it and don't return it. Ex: "a" = 1, "b" = 2, etc.

NOTES:
- I wanted to find a solution without using an object lookup and hard coding alphabet position values.


QUESTIONS:

PARAMETERS AND RETURN:
- Parameters: String (text)
- Return: String - Characters are replaced with position in alphabet

EXAMPLES:
- alphabetPosition("abc"),"1 2 3"


SOLUTION:

function alphabetPosition(text) {
  const positions = []
  for (const char of text.toUpperCase()){
      const currCharCode = char.charCodeAt(0)
      const currCharIsLetter = currCharCode >= 65 && currCharCode <= 90
      if(currCharIsLetter){
        positions.push( (currCharCode - 65) + 1 )
      }
  }
  return positions.join(' ')
}

ALTERNATIVE/S:
function alphabetPosition(text) {
  const CHAR_CODE_A = 'A'.charCodeAt(0)
  return [...text.toUpperCase()].filter(char => char >= 'A' && char <= 'Z')
                                .map(char => char.charCodeAt(0) - CHAR_CODE_A + 1)
                                .join(" ")
}


----------------------------------------------------------------------
DATE: 11/17/26

CHALLENGE NAME: Duplicate Encoder

DESCRIPTION: The goal of this exercise is to convert a string to a new string where 
each character in the new string is "(" if that character appears only once in the original string, 
or ")" if that character appears more than once in the original string. 
Ignore capitalization when determining if a character is a duplicate.

NOTES:
- All chars in my return string will be ( or )
- Returned string will be same length as input string

QUESTIONS:
- Handle empty input string?
- Exit early if string length is 0 or 1?

PARAMETERS AND RETURN:
- Parameters: String (str)
- Return: String - modified version of (str) where chars are encoded based on above rules in description

EXAMPLES:
duplicateEncode("A"),"(" // Occurs once
duplicateEncode("Aa"),"))" // Occurs more than once, case insensitive
duplicateEncode("Aabb"),"))))" // Occurs more than once, case insensitive
duplicateEncode("recede"), "()()()" // "E" repeates, "r,c,d" appear once
duplicateEncode(" "),"(" // Space is treated as a character
duplicateEncode(""), "" // Unclear on what challenge expects in this situation


SOLUTION:

function duplicateEncode(str){
  const chars = str.toLowerCase()
  const encodedChars = []

  // Sets holding seen characters and duplicates
  const seenChars = new Set() 
  const duplicates = new Set() 
  
  // Determine if we've seen character before
  for (const char of chars){
    if (seenChars.has(char)){
      duplicates.add(char)
    } 
    seenChars.add(char)   
  }

  // Explicitly encode characters
  for (const char of chars){
    encodedChars.push(duplicates.has(char) ? ")" : "(") 
  }
  // Alternative - Combine encoding and return: 
      // return [...chars].map(char => duplicates.has(char) ? ")" : "(").join('')

  return encodedChars.join("")
}

ALTERNATIVE/S:
function duplicateEncode(str){
  const chars = str.toLowerCase()
  const charCounts = {}
  
  // Count occurances of each char
  for(const char of chars){
    charCounts[char] = (charCounts[char] ?? 0) + 1
  }

// to Encode characters
    return [...chars].map(char => charCounts[char] > 1 ? ")" : "(").join('')
}


----------------------------------------------------------------------
DATE: 11/16/26

CHALLENGE NAME: Counting Duplicates


DESCRIPTION: Write a function that will return the count of distinct case-insensitive alphabetic characters 
and numeric digits that occur more than once in the input string. 
The input string can be assumed to contain only alphabets (both uppercase and lowercase) and numeric digits.


PARAMETERS AND RETURN:
- Parameters: String (text)
- Return: Number - Count of distinct case-insensitive alpha-chars and numeric digits that occur more than once in input string

EXAMPLES:
- duplicateCount('abc'), 0 // no characters repeat more than once
- duplicateCount('aa'), 1 // A Count > 1
- duplicateCount('aaAAaA'), 1 // A Count > 1
- duplicateCount('aabbcc'), 3 // All char Count > 1
- duplicateCount('11'), 1 // # Count > 1
- duplicateCount('aA'), 1 // Case-insensitive A count > 1


QUESTIONS:
- 

SOLUTION:

function duplicateCount(text) {
  const seen = new Set()
  const duplicates = new Set()

  for (const char of text.toLowerCase()) {
    if (seen.has(char)) {
      duplicates.add(char)
    }
    seen.add(char)
  }
  return duplicates.size
}

ALTERNATIVE/S:
function duplicateCount(text) {
  const charCounts = {}

  for (const char of text.toLowerCase()) {
    charCounts[char] = (charCounts[char] ?? 0) + 1
  }

  return Object.values(charCounts).filter(count => count > 1).length
}




----------------------------------------------------------------------
DATE: 11/13/26

CHALLENGE NAME: Exes and Ohs

DESCRIPTION: Check to see if a string has the same amount of 'x's and 'o's. 
The method must return a boolean and be case insensitive. The string can contain any char.

PARAMETERS AND RETURN:
- Parameters: String (str)
- Return: Boolean

EXAMPLES:
- XO("ooxx") => true // 2x O , 2x X
- XO("xooxx") => false // 2x O,3x X
- XO("ooxXm") => true // 2x O, 2x X
- XO("zpzpzpp") => true // 0x O, 0x X
- XO("zzoo") => false // Ox2 , 0xX

QUESTIONS:


SOLUTION:
function XO(str) {
    const characters = str.toLowerCase()
    let countO = 0
    let countX = 0
    for (const char of characters){
      if (char === 'x'){
        countX++
      } else if (char === 'o'){
        countO++
      }
    }
    return countO === countX
}

ALTERNATIVE/S:

----------------------------------------------------------------------
DATE: 11/11/26

CHALLENGE NAME: Isograms

DESCRIPTION: An isogram is a word that has no repeating letters, consecutive or non-consecutive. 
Implement a function that determines whether a string that contains only letters is an isogram. Assume the empty string is an isogram. Ignore letter case.

PARAMETERS AND RETURN:
- Parameters: String (str)
- Return: Boolean representing isogram status

EXAMPLES:
- isIsogram("aba"), false // "A" repeats 
- isIsogram("moOse"), false // "O" repeated, ignore letter case
- isIsogram("Dermatoglyphics"), true  // all letters are unique


QUESTIONS:
Am I to assume this string is a single word with no spaces or other seperators?
Any notes on length of string input?

SOLUTION:

function isIsogram(str){
  const letters = str.toLowerCase()
  const seenChars = {}
  for (const char of letters){
      if(char in seenChars){
        return false
      } else { 
        seenChars[char] = true
      }
  }
  return true
}

ALTERNATIVE/S:
// Create a set, check if the size of the set (unique characters) equals the input string length
function isIsogram(str) {
  const letters = str.toLowerCase()
  return new Set(letters).size === letters.length
}



// Use a set to track unique letters seen, add characters as you go, verify if seen, early exit
function isIsogram(str){
  const seenLetters = new Set()
  
  for (const char of str.toLowerCase()){
    if(seenLetters.has(char)){
      return false
    } else {
      seenLetters.add(char)
    }
  }
  return true
}




----------------------------------------------------------------------
DATE: 11/10/26

CHALLENGE NAME: Shortest Word

DESCRIPTION: Simple, given a string of words, return the length of the shortest word(s).

String will never be empty and you do not need to account for different data types.

PARAMETERS AND RETURN:
- Parameters:  s (string of words)
- Return: number (length of shortest word)

EXAMPLES:
- findShort("apple banana watermelon"), 5

QUESTIONS: How is a word defined? How are the words seperated?

SOLUTION:

function findShort(s){
  const words = s.split(' ')
  
  let shortestWordSeen = words[0].length

  for (let i = 1; i < words.length; i++){
    const currWordLength = words[i].length
    if (currWordLength <  shortestWordSeen){
      shortestWordSeen = currWordLength
    }
  } 
  return shortestWordSeen

}

----------------------------------------------------------------------
DATE: 11/4/26

CHALLENGE NAME: Descending Order

DESCRIPTION: Your task is to make a function that can take any non-negative integer as an argument and return it with its digits in descending order. 
Essentially, rearrange the digits to create the highest possible number.

PARAMETERS AND RETURN:
- Parameters: Integer (n)
- Return: Integer

EXAMPLES:
- decendingOrder(42145), 54421
- decendingOrder(145263), 654321
- decendingOrder(123456789), 987654321

SOLUTION:

  function descendingOrder(n) {
  const descendingDigits = String(n)
    .split('')
    .sort((a, b) => b - a)
    .join('')

  return Number(descendingDigits)
}


----------------------------------------------------------------------
DATE: 11/3/26

CHALLENGE NAME: Get the Middle Character

DESCRIPTION: You are going to be given a non-empty string. Your job is to return the middle character(s) of the string.
If the string's length is odd, return the middle character.
If the string's length is even, return the middle 2 characters.

PARAMETERS AND RETURN:
- Parameters: String s
- Return: String 

EXAMPLES:
- getMiddle('a'), 'a'
- getMiddle('abc'),'b'
- getMiddle('testing'),'t'
- getMiddle('middle'),'dd'

INITIAL SOLUTION:

function getMiddle(s) {
  const midpoint = Math.floor(s.length / 2)

  if (s.length % 2 === 0) {
    return s.slice(midpoint - 1, midpoint + 1)
  }

  return s[midpoint]
}

REFACTOR / ALTERNATIVE:


NOTES:
- [Key concept]
- [Alternative approach or edge case to remember]

----------------------------------------------------------------------
DATE: 11/2/26

CHALLENGE NAME: Array.diff

DESCRIPTION: Implement a function that computes the difference between two lists. 
The function should remove all occurrences of elements from the first list (a) that are present in the second list (b). 
The order of elements in the first list should be preserved in the result.

PARAMETERS AND RETURN:
- Parameters: 2 Arrays of Integers (a,b) 
- Return: Array of Integers

EXAMPLES:
- arrayDiff([1, 2],[1]), [2]
- arrayDiff([[1, 2, 2, 2, 3],[2]), [1,3]

INITIAL SOLUTION:


function arrayDiff(a,b){
  // make a  set from b so we get unique values
  const valuesToRemove = new Set(b)
  // filter A, based on criteria that it is not in b
  const differenceInArrs = a.filter(n => !valuesToRemove.has(n)) 
  return differenceInArrs
}


REFACTOR / ALTERNATIVE:
function arrayDiff(a, b){
  const valuesToRemove = new Set(b)
  return a.filter(num => !valuesToRemove.has(num)) 
}

NOTES:
- 

----------------------------------------------------------------------
DATE: 10/30/26

CHALLENGE NAME: Find the odd int

DESCRIPTION: Given an array of integers, find the one that appears an odd number of times.

There will always be only one integer that appears an odd number of times.

PARAMETERS AND RETURN:
- Parameters: Array of Integers
- Return: Number 

EXAMPLES:
- findOdd([7]),7
- findOdd([0]),0
- findOdd([1,1,2]),2
- findOdd([0,1,0,1,0]),0
- findOdd([1,2,2,3,3,3,4,3,3,3,2,2,1]),4

INITIAL SOLUTION:
function findOdd(intArr){
  const integerCount = {}
  // go through arr, increment count, and/or add new items to obj
  for (let i = 0; i < intArr.length; i++){
    const currNum = intArr[i]
    // If currNum has been seen already, increment. Otherwise add to obj and establish count.
    if (integerCount[currNum]) {
      integerCount[currNum]++
    } else {
      integerCount[currNum] = 1
    }
  }
  // iterate over obj and find odd 
  for (let int in integerCount){
    if(integerCount[int] % 2 !== 0){
      return Number(int)
    }
  }
}

REFACTOR / ALTERNATIVE:
function findOdd(intArr) {
  const integerCount = {}

  for (const currNum of intArr) {
    integerCount[currNum] = (integerCount[currNum] || 0) + 1
  }

  for (const [num, count] of Object.entries(integerCount)) {
    if (count % 2 !== 0) {
      return Number(num)
    }
  }
}

NOTES:
- [Key concept]
- [Alternative approach or edge case to remember]

----------------------------------------------------------------------
DATE: 10/29/26

CHALLENGE NAME: Highest and Lowest

DESCRIPTION: In this assignment you are given a string of space separated numbers, 
and have to return the highest and lowest number. All numbers are valid Int32, no need to validate them.
There will always be at least one number in the input string.
Output string must be two numbers separated by a single space, and highest number is first.

PARAMETERS AND RETURN:
- Parameters: String (numbers)
- Return: String ("High Number Low Number")

EXAMPLES:
- highAndLow("1 2 3 4 5"), "5 1" 
- highAndLow("1 2 -3 4 5"), "5 -3" 
- highAndLow("1 9 3 4 -5"), "9 -5" 

SOLUTION:
function highAndLow(numbers){
  // Ensure each number is correct data type for evaluation
  const numsArr = numbers.split(' ').map((x) => Number(x))
  
  let highest = numsArr[0] 
  let lowest = numsArr[0] 
  
  for(let i = 0; i < numsArr.length; i++) {
      const currNum = numsArr[i] 
      if (currNum < lowest) {
        lowest = currNum 
      }
      else if (currNum > highest){
        highest = currNum
      }
  }
  return `${highest} ${lowest}`

}


REFACTOR / Alternative:
- Could use Math.min  / Math.max to shorten code, but would require looping array twice

NOTES:
- Convert to numbers before comparing. Split gives array of strings, and Strings compare character by character, so "10" < "9" is true.

----------------------------------------------------------------------
DATE: 10/28/26

CHALLENGE NAME:Sum of positive

DESCRIPTION: You get an array of numbers, return the sum of all of the positives ones.


PARAMETERS AND RETURN:
- Parameters:  Array (arr)
- Return: Integer (currTotal)

EXAMPLES:
- positiveSum([1, 2, 3, 4, 5]), 15  // All positive
- positiveSum([1, -2, 3, -4, 5]), 9 // Mixed positive and negative
- positiveSum([]), 0 // Empty array
- positiveSum([-1, -2, -3]), 0 // No positive numbers
- positiveSum([0, 0, 0]), 0 // Zeros only
- positiveSum([5]), 5 //Single positive number

SOLUTION:

function positiveSum(arr) {
  let currTotal = 0

  for (let i = 0; i < arr.length; i++){
    const currNum = arr[i]

    if (currNum > 0) {
      currTotal += currNum
    }
  }
  return currTotal
}


REFACTOR:
 - Can use Filter & Reduce
----------------------------------------------------------------------
DATE: 10/27/26 

CHALLENGE NAME: Who likes it?

DESCRIPTION: 
You probably know the "like" system from Facebook and other pages. People can "like" blog posts, pictures or other items. 
We want to create the text that should be displayed next to such an item.
Implement the function which takes an array containing the names of people that like an item. 
It must return the display text as shown in the below examples:


PARAMETERS AND RETURN:
- Parameters: Array (names)
- Return: String (likesStatement)

EXAMPLES:
- likes([]), "no one likes this"
- likes(["Peter"]), "Peter likes this"
- likes(["Jacob", "Alex"]), "Jacob and Alex like this"
- likes(["Max", "John", "Mark"]), "Max, John and Mark like this"
- likes(["Alex", "Jacob", "Mark", "Max"]), "Alex, Jacob and 2 others like this"

ORIGINAL SOLUTION:

// this function takes an array (names) returns a 'likesStatement' representing who if anyonelikes this post.
function likes(names){
  // Find length of array 
  const arrLength = names.length

  // Establish likesStatement 
  let likesStatement = ""

  // Length determines which template will be used
  if (arrLength === 0){
    likesStatement = "no one likes this"
  } 
  else if(arrLength === 1){
    likesStatement = `${names[0]} likes this`
  }
  else if (arrLength === 2){
    likesStatement = `${names[0]} and ${names[1]} like this`
  }
  else if (arrLength === 3){
    likesStatement = `${names[0]}, ${names[1]} and ${names[2]} like this`
  }
  else {
    likesStatement = `${names[0]}, ${names[1]} and ${arrLength - 2} others like this`
  }

  return likesStatement
}

REFACTOR:
 if (arrLength === 0) {
    return "no one likes this"
  } else if (arrLength === 1) {
    return `${names[0]} likes this`
  } else if (arrLength === 2) {
    return `${names[0]} and ${names[1]} like this`
  } else if (arrLength === 3) {
    return `${names[0]}, ${names[1]} and ${names[2]} like this`
  } else {
    return `${names[0]}, ${names[1]} and ${arrLength - 2} others like this`
  }
}

----------------------------------------------------------------------
DATE: 10/26/26

CHALLENGE NAME:
Vowel Count

DESCRIPTION:
- Return the number (count) of vowels in the given string.
- We will consider a, e, i, o, u as vowels for this challenge (but not y).
- The input string will only consist of lower case letters and/or spaces.

PARAMETERS AND RETURN:
- Parameters: string (str)
- Return: number (count)

EXAMPLES:
- getCount('a'), 1
- getCount('b'), 0
- getCount(' '), 0
- getCount('y'), 0
- getCount('a e i o u'), 5

SOLUTION:

function getCount(str){
// create variable to hold current count of vowels.
  let count = 0
// establish valid vowels.
  const vowels = new Set (['a','e','i','o','u'])

// iterate over input string
  for(let i = 0; i < str.length; i++){
    const currChar = str[i]
    // check if character is a vowel
    if(vowels.has(currChar)){
      count++
    }
   
  }
  return count
}


NOTES:
Alternative approach: 
- I could have used an Object instead of a Set, 
- I'd check for vowel with if(Object.hasOwn(vowels, curChar)) {count ++}

Edge cases: 
The challenge specifies lowercase input, so uppercase handling isn't required but could be.

----------------------------------------------------------------------
DATE: 10/23/26

CHALLENGE NAME: Even or Odd

DESCRIPTION:
Create a function that takes an integer as an argument and returns "Even" for even numbers or "Odd" for odd numbers.

PARAMETERS AND RETURN:
- Parameters: num -> Integer
- Return: "Even or Odd" -> String

EXAMPLES:
- [8] → "Even"
- [1] → "Odd"
- [0] → "Even"
- [-1] → "Odd"
- [-2] → "Even"


SOLUTION:
function returnsParity (num){
  const isEven = num % 2 === 0 
  return isEven ? "Even" : "Odd"
}

// Tests
    console.log(returnsParity(8),  "Even" , 8)
    console.log(returnsParity(1),  "Odd",   1)
    console.log(returnsParity(0),  "Even",  0)
    console.log(returnsParity(-1), "Odd",  -1)
    console.log(returnsParity(-2), "Even", -2)

NOTES:
-  Negative integers work without Math.abs() because negative even numbers still have a remainder of 0 when divided by 2. 
-  Zero is also even. The function can be simplified to return num % 2 === 0 ? "Even" : "Odd" without an intermediate variable.



6/4/2026
Vowel Count:
Return the number (count) of vowels in the given string.

We will consider a, e, i, o, u as vowels (but not y).

The input string will only consist of lower case letters and/or spaces.

// Parameters and Return: str -> # of vowels in input.
// Examples: 'abc' -> 1, 'aeiouy' -> 5, 'b' -> 0, '  ' -> 0, 

function getCount(str) {
  // create variable to hold count of vowels
  let vowelCount = 0
  // iterate over each letter in str, increment count if current letter is vowel.
  for (let char of str){
    if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u'){
      vowelCount++
    }
  }
  return vowelCount
}





6/2/2026
Multiples of 3 or 5:
If we list all the natural numbers below 10 that are multiples of 3 or 5, we get 3, 5, 6 and 9. The sum of these multiples is 23.

Finish the solution so that it returns the sum of all the multiples of 3 or 5 below the number passed in.

Additionally, if the number is negative, return 0.

Note: If a number is a multiple of both 3 and 5, only count it once.

// numeric value (number) -> sum of all multiples of 3 or 5 below at number.
function solution(number){
   // if negative numeric value -> 0
  if (number < 0) {
    return 0
  }
  // Create variable to hold sum
  let sum = 0
  
   // Check if each number is divisible by 3 or 5, if so add to sum.
  for (let i = 0; i < number; i++) {
    if(i % 3 === 0 || i % 5 === 0) {
      sum += i
    }
  }
  return sum
}



6/1/2026
Even or Odd:
Create a function that takes an integer as an argument and returns "Even" for even numbers or "Odd" for odd numbers.

  // number -> "Even" or "Odd"
  // 1 -> "Odd",  2 -> "Even", 0 - > "" , -1 -> "Odd", -2 -> "Even"

function evenOrOdd(number) {  
  let result = 'Even'
  // Check remainder if dividing by 2, 
  const remainder = number % 2
  if (remainder !== 0) {
    result = 'Odd'
  }
  
  return result
}

Refactored:

function evenOrOdd(number) {  
  return number % 2 === 0 ? "Even" : "Odd"
}