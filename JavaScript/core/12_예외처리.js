 /*
       * 예외처리
 : 실행 중 발생하는 오류를 처리하여 프로그램이 중단되지 않고 지속되도록 하기위해 사용
 : try / catch / finally, throw, Error 객체
 */

 //에러 발생시 예외처리
 // -> JSON.parse() 사용시 올바르지 않은 JSON 문자열을 전달하면 에러발생
 try {
    const data = JSON.parse("테스트"); // 에러발생
 console.log(data); 
 } catch (error) {
    console.log("에러발생", error.message);
 } finally {
    console.log("에러랑 상관없이 항상 실행");
 }

 // throw를 사용하여 에러발생 -> 예외처리
 function divide(n1,n2) {
    if (n2 === 0) {
        throw new Error("0으로 나눌 수 없음");
    }

    return n1 / n2;
 }

 try {
 console.log (divide(10, 2));
 console.log (divide(10, 0));

 } catch (err) {
    console.log("ERROR::", err.message);
 } finally {
 console.log("계산완료");
 }