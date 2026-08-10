// 배열 array 타입
// 순서가 있는 데이터 집합
// JS배열은 크기가 동적으로 변경(자바의 list와 유사)

const members = ["폼폼푸린","아냐포져","강감찬"];

// * push : 맨 뒤에 데이터(요소) 추가
members.push("가츠");
console.log(members);

// * pop : 맨 뒤 데이터 제거하고 반환
console.log(members.pop());
console.log(members);

// * unshift : 맨 앞에 데이터  추가
members.unshift("가츠");
console.log(members);

// *  shift : 맨앞의 데이터 제거
console.log(members.shift());
console.log(members);

console.log(members[0]);

members[2] = "가츠";
console.log(members);

//* splice : 배열의 특정 위치 요소 제거 또는 변경
// 배열명.splice(시작인덱스, 제거할 갯수[, 변경할 값])
let arr = ["a", "b", "c", "d", "e"];

const spArr = arr.splice(1,2);
console.log(spArr);
console.log(arr);

//slice : 배열의 일부분을 추출하여 새배열로 반환(원본유지)
arr = ["a", "b", "c", "d", "e"];

const slArr = arr.slice(0,3);
console.log(slArr);
console.log(arr);

//검색, 문자열 변환, 정렬 

//* indexOf : 해당 값이 배열에 존재하면 인덱스 번호 반환 , 존재안하면 -1반환

const colors = ["red", "green", "blue"];
console.log(colors.indexOf("green"));
console.log(colors.indexOf("pink"));

//* includes : 해당 값이 배열에 존재하면 트루, 아니면 false
console.log(colors.includes("green"));
console.log(colors.includes("pink"));

//* join : 배열 데이터(요소)를 구분자로 연결, 하나의 문자열 반환
console.log(colors.join());
console.log(colors.join("/"));

//* sort : 배열 데이터 정렬
colors.sort();
console.log(colors);

//* reverse : 배열 순서를 반대로 뒤집음
colors.reverse();
console.log(colors);

const nArr = [10, 3, 25, 7];

nArr.sort((a,b) => a - b);
console.log(nArr);

nArr.sort((a,b) => b - a);
console.log(nArr);

// 배열의 고차함수 : 함수를 인자(콜백함수)로 받는 함수

const stdList = [
    {id: 1, name: "임수진", java:90, spl:77},
    {id: 2, name: "김수진", java:30, spl:74},
    {id: 3, name: "강수진", java:50, spl:71},
];

stdList.forEach((value, index) => {

        console.log(`${index} 번째 : ${value.name}`);


});

let numbers = [1,2,3];
/*const newArr = numbers.map((n)=> {
    return n*2 ;
});
*/
const newArr = numbers.map((n) => n*2);
console.log(newArr);

const names = stdList.map((std) => std.name);
console.log(names);


numbers = [1,2,3,4,5,6,7,8,9,10];

const even = numbers.filter((value) => value % 2 === 0);
console.log(even);
     
const stds2 = stdList.filter((std) => std.id !== 2);
console.log(stds2);
console.log(stdList);



const scoreList = [10,20,30];

const total = scoreList.reduce((sum,curr) => {

    return sum+curr;


}, 0);
console.log(total);

const javaTotal = stdList.reduce((sum, std) => sum + std.java, 0);
console.log(javaTotal);


const result = stdList.find((std)=>std.name === "홍길동");
console.log(result);

const idx = stdList.findIndex((std) => std.name === "임수진");
console.log(idx);

const arr2 = [1,2,3,4,5];

console.log(arr2.some((n)=> n > 3));
console.log(arr2.every((n)=> n > 3));













































































































