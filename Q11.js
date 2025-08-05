
function countVowels(sentence) {
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    const vowelCount = {};

    for (let char of sentence) {
        if (vowels.includes(char)) {
            char = char.toLowerCase();
            if (vowelCount[char]) {
                vowelCount[char]++;
            } else {
                vowelCount[char] = 1;
            }
        }
    }

    return vowelCount;
}
console.log(countVowels("Hello World! This is a test sentence.")); 
