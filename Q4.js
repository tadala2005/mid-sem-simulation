let sum = 0;
for(let i =0; i <= 200; i++){
    let even =[i] % 10;
    if(even === 0){
        let sum = [i] + [i+1];
    }
    console.log(sum);
    
}