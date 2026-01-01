interface Shop {
    name : string
    type : string
    branches : number
}


const s : Shop = {
    name : "ankush",
    type : "book",
    branches : 2,


}

interface A extends Shop{
    lung : string
}

interface Discout {
    (price : number ) : void
}


const ank   : Discout = (p : number )  =>{
    console.log("jkl");
    return "ankush";


}


const b : A = {
    name : "jl",
    type : "jl",
    branches : 3,
    lung : "jl"
}






/// generics

function wrapArray <T> (ank : T) : T[]{
    
    return [ank];



}

function gen <A , B> (a : A , b : B) : B {
    return b;
}


interface Box <A>{
    name : A
}


const bux : Box <string> = {name : "jl"};



interface Api<X>{
    status : number, 
    response : X
}

const api : Api <{long : string}>= {status : 300 , response : {long : "jl"}}