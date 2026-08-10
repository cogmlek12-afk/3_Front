// * 객체 (object)
// :({}) 안에 속성명:속성값 (key.value) 형태로 정의
// : 속성 값으로는 문자, 숫자, 배열, 객체, 함수 등 모든 자료형 가능


const lunch = { 
    name : "백반",
    price : 9000,
    kind : "한식",
    side : ["불고기", "김치", "잡채"]
};

//속성 접근 방법 (2가지)
// 1) 점 표기법 : 객체명.속성명(키값)
// 2) 대괄호 표기법 : 객체명["속성명"] 
// -> for...of 문 사용시 객체명[변수명]

console.log("어제점심", lunch.name);
console.log("가격", lunch["price"]);

//속성값 수정
lunch.price = 6000;
console.log("변경된 가격: ", lunch.price);

//새로운 속성 추가 => 객체명.추가할속성명 = 속성값;
lunch.address = "강남";
console.log(lunch);

// ---------
/*
         * 메소드 (Method) : 객체 내부에 정의된 함수
              -this(자기자신을 가르킴) : 해당 메소드를 호출한 객체를 가리킴
                 => 화살표 함수로 메소드정의시 this는 상위 스코프를 가리키므로 
                 일반 함수 표현식을 사용하세용
*/

const person = {
    name : "채희", 
    eat : function(food) {

        console.log(`${this.name} 는 ${food}를 먹음`);
    }
}

person.eat("호두");

/*
         *단축 속성명 (short Property Names)
         : 객체 생성시 키값과 변수명이 동일한 경우 축약표현 가능
*/
const name = "토토로";
const age = 1300;
// {name: xxx, age: xx}
const character = { name , age };      //
console.log(character);

/*
    * JSON(javascript object notation)
          : 클라이언트와 서버간 데이터 주고받을때 사용하는 표준 텍스트 포맷
          : 구조(형태)가 자바스트립트 객체랑 유사해보여도 실제론 순수한 문자열 타입(string)

*/
const user = {
    name: "임수진",
    age: 20,
    skills: ["java", "sql", "html", "css", "js"],
    introduce: function() {
        console.log("ㅎㅇ", + this.name + "입니당");
    }
}

//객체 -> json :: 문자열로 변환
// JSON.stringify(객체명)
const jsonStr = JSON.stringify(user);
console.log(jsonStr);
//json에선 키값을 문자열로 작성
console.log(typeof jsonStr);      //string

// JSON 문자열 -> 객체 변환   -->서버에서 받아온 데이터를 파싱할때 사용(파싱:데이터를 해석해서 사용할 수 있는 형태로 바꾸는 과정)
// JSON.parse(JSON문자열)
const jsonObj = JSON.parse(jsonStr);
console.log(jsonObj);
console.log(jsonObj.name);
console.log(typeof jsonObj);


