

function countVowels(sentence) {
    const vowels = 'aeiouAEIOU';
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
