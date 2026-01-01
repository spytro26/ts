let number : any = "342";
let lengt = (number as string).length;

type localhost  = {
    name : string,
    id : number 
}
const a = '{"name" : "ankush" , "id" : 3}';
const b = JSON.parse(a) as localhost;



// unkown vs any 
let number2 : unknown = "342";
 number2 = 3;
//  number2.toUpperCase();
// this will give error 


/// try catch 

try {

}catch(error){
    if(error instanceof Error){
        console.log(error.message);
    }
    console.log(error); 

}



// as 


const data : unknown = "324";
const dat1  : string = data as string;


 // never 