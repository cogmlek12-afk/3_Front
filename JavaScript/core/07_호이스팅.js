
// 호이스팅 : JS엔진은 코드실행 전 메모리 평가 단계를 거치며 변수와 함수 선언을 상위에 미리 등록

//-> 코드가 실제이동하는게 아니라 선언 정보가 메모리에 먼저 등록됨
// var선언은 undefinde로 초기화됨
// let, const 선언은 TDZ(Temporal Dead Zone)에 머물러 접근이 제한됨 (오류발생)

//var변수
console.log("선언 전 :", name);
var name = "국밥";
console.log("선언 후", name);

//t, const변수
console.log("선언 전:", name2);
let name2 = "복숭아";
console.log("선언 후: ", name2);

// 함수 선언문의 호이스팅
hello();
function hello() {
    console.log("hello");
}

//hello();


//bye();
const bye = function() {
      console.log("bye");
}

//bye(); 