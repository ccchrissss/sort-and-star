function twoSort(s) {

  let firstEl = s.sort()[0]

  let firstElArr = firstEl.split('')

  for (let i = 0; i < firstElArr.length - 1; i++) {

    firstElArr[i] = firstElArr[i].concat('***')
  }

  return firstElArr.join('')

}

console.log(twoSort(['yo', 'hey', 'ho']))
console.log(twoSort(['whats', 'love', 'got', 'to', 'do', 'with', 'it']))

// params: list of strings
// return: a string with "***" btw each of its letters
// e.g. twoSort(['yo', 'hey', 'ho'])
// 'h***e***y'
// e.g. twoSort(['whats', 'love', 'got', 'to', 'do', 'with', 'it'])
// 'd***o'

// declare a variable called firstEl, assigned to the 0th index of s.sort()
// split firstEl
// loop through firstEl, concat *** onto each el while index < firstEl length - 1
// join and return firstEl


