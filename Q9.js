function vowelsCount(str){
    let count = 0;
    const vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    
    for(let i = 0; i < vowels.length; i++) {
        if(vowels.includes(str[i])) {
            count++;
        }
    }
    
    return count;
}
console.log(vowelsCount("my name is tadala chingeni")); 