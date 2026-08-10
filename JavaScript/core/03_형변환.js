/*
* 형변환 : 데이터 타입을 변환하는 것.
=> 연산 수행시 피연산자의 타입이 일치해야 하므로 형변환이 발생함

-명시적 형변환(강제)
-묵시적 형변환(자동)
*/

// * 명시적 형변환
console.log(Number("123"));
console.log(Number("123px")); //nan 숫자가 아닌 문자가 포함되면 nan

console.log(parseInt("123px")) ;
console.log(parseInt("px123")) ;

console.log(parseFloat("99.9kg"));

console.log (String(123));
console.log ( (123).toString () );

console.log(Boolean("true")); //true
console.log(Boolean(0)); //false 

console.log(!!"abc"); //true
console.log(!!"");

//*묵시적 형변환

// + 더하기 연산자에 문자열이 포함되면, 문자열 연결이 우선 적용 됨
console.log(1+"1");
console.log("5"+3);   //53

console.log(parseInt("5")+3);    //8

// - * / 연산자는 수학적 연산이 우선되어 피연산자를 숫자로 변환함
console.log(1-"1");  //0
console.log("5" * "2"); //10
console.log(true - "2"); //-1 (true는 숫자1로 변환)

/*

        *true, false로 취급되는 값

        -falsy 값 (7개) : false, 0, -0, "", null, undefined, NaN

        위 7개를 제외한 모든값음 Truthy로 취급
        => [] -> true, {} -> true, "0" -> true 
        */

        ""? console.log("빈 문자열은 true다.") : console.log("빈 문자열은 false다.");
       // ==> 빈 문자열은 falsy " "

       [] ? console.log("빈 배열은 true다. ") : console.log("빈 배열은 false다.")
       // ==> 빈 문자열은 truthy " "

    
       const arr = [];

       if(arr) { //배열이 비어있어도 trythy..~
        console.log("배열이 존재함!!");
       }


// 배열이 비어있는 지 판별 => length 를 통해 검사
if (arr.length === 0 ) {
    console.log("배열이 비어있음");
}


if (arr.length !== 0 ) {
    console.log("배열이 비어있지 않음");
}


















