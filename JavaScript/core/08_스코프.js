//스코프 : 변수와 함수가 접근할 수 있는 유효한 범위
//      : 식별자(변수명, 함수명)를 찾을 때 순서
//      : 현재 스코프 -> 상위 스코프 -> 전역 스코프

var num1 = 20;

function test1() {
    console.log(num1); //전역 변수 num1(20) 참조

}

function test2() {
    var num1 = 30;
    console.log(num1); // 지역변수 num1(30) 참조
}

test1();
test2();

var num2 = 50;
function test3() {
     var num2 = 70;

     test4();
     console.log("test3 ::",num2);     
}

function test4() {
    console.log("test4 ::",num2);
}

test3();

//렉시컬 스코프 : 변수가 어디에서 선언되었는지에 따라 그 변수를 사용할 수 있는 범위가 결정되는 규칙입니다. 
// 쉽게 말해, 코드를 작성한 위치(구조)를 기준으로 변수의 유효 범위가 정해집니다.

// var : 함수 스코프
// let, const : 블록 스코프

var i = 777;
for(var i = 0; i < 10; i++) {


}

console.log("i: ", i)

// var : 함수스코프를 따르므로 for문 블록 내부에서 동일한 이름의 변수 사용시 전역 변수가 덮어씌어짐



 let j = 999;
 for(let j = 0; j<10; j++) {}
 console.log("j: ", j);
// let : 블록 스코프를 따르므로 for문 블록 내부의 j와 외부(전역) j는 별개의 변수




















