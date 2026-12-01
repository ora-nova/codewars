function pigLatin(string){
    let vowels="aeiou";
    let low=string.toLowerCase().trim();
    let array=low.split('');
    let vowel=vowels.split('');
    let alpha=/^[a-z]+$/;
    if(string.includes(" ")){
        let arr=string.trim().split(" ").map((word)=>{
            let isCapitalized = word[0] === word[0].toUpperCase();
            if(word.startsWith("a")|| word.startsWith("e")||word.startsWith("i") || word.startsWith("o")|| word.startsWith("u")){
                return word+="way";
            };
            let exl=word.split('');
            if(exl.every(char=>!vowels.includes(char))){
                return exl.join('') + "ay";
        };
    
        while(!vowels.includes(exl[0])){
            exl.push(exl.shift());
    };
    return exl.join('') + "ay";
        }).join(" ");
        return arr;
    }
    if(Number(string)){
        return string;
    }
    if(!alpha.test(low)){
        return null;
    }
    if(low.startsWith("a")|| low.startsWith("e")||low.startsWith("i") || low.startsWith("o")|| low.startsWith("u")){
        return low+="way";
    };
    if(array.every(char=>!vowels.includes(char))){
            return array.join('') + "ay";
    };
    while(!vowels.includes(array[0])){
            array.push(array.shift());
    };
    
    return  array.join('') +"ay"
    
    }
    console.log(pigLatin("Hello World"));
    