let var1  : number | string ;
let var2 : "ankush" | "ayush";

type a = {
    name : "ankush",
    class : 10
}
type b = {
    name : "ays",
}
type c = a  | b; 
// type narrowing and type Guards

// unkwon

class ankush {
    serve (){
        console.log("inside ankush")
      return "1";
    }

}
class ayush {
    serve () {
        console.log("inside ayush");
        return "2"
    }
}

function serve (chai : ankush | ayush){
    if(chai instanceof ankush){
        console.log('ankush instance');
    };


}


// ------- 

type lalu = {
    name :string,
    sugar : number,

}

function isChaiorder (obj : any )  : obj is lalu {
    return (
        typeof obj  == "object" && 
        obj != null &&
        typeof obj.name === "string" &&
        typeof obj.sugar === "number"
    )

}

// now use this function to check whter its type or not 

// in for checking key in the object 



let userInfo : [string , number , boolean ? ]
