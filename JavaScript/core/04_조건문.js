/*
           * 조건문
       - if / else if / else
       - switch
       - 삼항 연산자
*/



// if
const score = prompt("점수입력 : ")
let grade;

if (score >= 90 ) {
    grade = 'A';
} else if (score >= 80 ){
    grade = 'B';  
} else if (score >= 70 ){
    grade = 'C';
} else {
    grade = 'D';
}

console.log(grade);


//switch
const day = 3;

switch(day) {
    case 0: //day == 0
              console.log("일요일");
              break;
               case 1: //day == 0
              console.log("월요일");
              break;
               case 2: //day == 0
              console.log("화요일");
              break;
               case 3: //day == 0
              console.log("수요일");
              break;

              default :
              console.log("목욜이후, 또는 잘못된 값");
              break;
              

}