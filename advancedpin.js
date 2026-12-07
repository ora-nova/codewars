function translate(string){
    let vowels="aeiou";
    let low=string.toLowerCase().trim();
    let isCapitalized = string[0] === string[0].toUpperCase();
    let array=low.split('');
    let vowel=vowels.split('');
    let alpha=/^[a-z]+$/;
    if(string.includes(" ")){
        let arr=string.trim().split(" ").map((word)=>{
            let isCapitalized = word[0] === word[0].toUpperCase();
            let punctuation = word.match(/[^a-z]/gi)?.join('') || "";
let cleanWord = word.replace(/[^a-z]/gi, "");
            let lowWord=cleanWord.toLowerCase();
            if (!cleanWord) return word;
if (/^\d+$/.test(cleanWord)) return word;
            if(lowWord.startsWith("a")|| lowWord.startsWith("e")||lowWord.startsWith("i") || lowWord.startsWith("o")|| lowWord.startsWith("u")){
                 let res = lowWord+="way";
                return (isCapitalized ? res[0].toUpperCase() + res.slice(1) : res) + punctuation
            };
            let exl=lowWord.split('');
            if(exl.every(char=>!vowels.includes(char))){
                let res = exl.join('') + "ay";
                return (isCapitalized ? res[0].toUpperCase() + res.slice(1) : res) + punctuation
        };
    
        while(!vowels.includes(exl[0])){
            exl.push(exl.shift());
    };
    let res= exl.join('') + "ay";

    return (isCapitalized ? res[0].toUpperCase()+ res.slice(1) : res) + punctuation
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
        let res = low + "way";
        return isCapitalized ? res[0].toUpperCase() + res.slice(1) : res;
    };
    if(array.every(char=>!vowels.includes(char))){
            return array.join('') + "ay";
    };
    while(!vowels.includes(array[0])){
            array.push(array.shift());
    };
    
    let res = array.join('') + "ay";
    return isCapitalized ? res[0].toUpperCase() + res.slice(1) : res;
    
    }

    