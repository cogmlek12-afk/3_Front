onload = function() {
/*
JS 코드작성시
1)대상요소 확인
2)뭔 이벤트 발생했을때 어떤 동작하는지 확인
3)동작할 내용을 이벤트 핸들러(함수)에 정의
*/

const textInput = document.querySelector("#textInput");

textInput.addEventListener('keyup',function() {
     // alert("동작 확인");
     const inputValue = textInput.value;

     document.querySelector("#totalLength").textContent 
     = inputValue.length;


     document.querySelector("#noSpaceLength").textContent
     = inputValue.replace(/ /g, '').length;
});

const todos = ["커피 한잔"];



const addTodoBtn = document.querySelector("#addTodoBtn")

addTodoBtn.addEventListener('click', function() {

    const inputValue = document.querySelector("#todoInput").value;

 
    todos.push(inputValue);

    renderTodos();

});


function renderTodos(){
    
    todoList.innerHTML = "";
    
    todos.forEach((value, index) => {
        //todos 배열에있는 데이터를 #todoList에 모두 출력
        
        
        
        
        const liEl = document.createElement("li"); 
        liEl.className = "list-group-item";
        liEl.textContent = value;
        
        todoList.appendChild(liEl);
    });
}



renderTodos();



// 카운트다운 타이머 

let timerId = null;

// - 시작버튼
 const startBtn = document.querySelector("#startTimerBtn");
 startBtn.addEventListener('click', function (){

    if (timerId !== null) {
        return;
    }

    // #timerDisplay영역의 값을 1초마다 1씩 감소 -> setInterval
    timerId = setInterval(function (){

        const timerDisplay = document.querySelector("#timerDisplay");
        
       let timerValue = document.querySelector("#timerDisplay").textContent;
       timerValue = parseInt(timerValue); //문자에서 번호로 변환
       timerValue--; // 1씩감소 !?!?!?????????

       timerDisplay.textContent = timerValue;


    }, 1000);

 });
// - 일시정지 
const pauseBtn = document.querySelector("#pauseTimerBtn");
pauseBtn.addEventListener('click', function(){


    clearInterval(timerId);
    timerId = null;
});
// - 리셋

const resetBtn = document.querySelector("#resetTimerBtn");
resetBtn.addEventListener('click', function (){

    document.querySelector("#timerDisplay").textContent = 10;

    clearInterval(timerId);
    timerId = null;


});



// ************* 할인율 계산기
// 1) 최종금액계산 버튼 button#calculateBtn
const calcBtn = document.querySelector("#calculateBtn");

calcBtn.addEventListener('click', function() {


const price = Number(document.querySelector("#itemSelect").value);
const qty = Number(document.querySelector("#itemQuantity").value);
const dis = Number(document.querySelector("#couponSelect").value);

const totalPrice = price * qty * (1 - dis);

document.querySelector("#priceResult").textContent = `결제금액 : ${totalPrice}원`
});



//숫자 배열 합계, 평균

let numbers = [];

function showNumbers() {
    
    document.querySelector("#numberArrayDisplay").textContent = numbers.join(",");


    const sumDisplay = document.querySelector("#sumDisplay");
    const avgDisplay = document.querySelector("#avgDisplay");

    if (numbers.length === 0) {
        sumDisplay.textContent = 0;
        avgDisplay.textContent = 0;
        return;
    }


    const total = numbers.reduce((sum, curr) => sum + curr, 0);

    document.querySelector("#sumDisplay").textContent = total;

    document.querySelector("#avgDisplay").textContent = total / numbers.length;
}

       // 숫자 추가버튼 선택
      const addBtn = document.querySelector("#addNumberBtn");

      addBtn.addEventListener('click', function () {
          //numbers 배열에 입력된 값 추가
         let num = Number(document.querySelector("#numberInput").value);

          if (num === '') {
            alert("숫자입력");
            return

          }

          num = Number(num);
          numbers.push(num);

          showNumbers();



      });


      // 초기화 버튼 

      const clearBtn = document.querySelector("#clearNumbersBtn");

       // 클릭이벤트

       clearBtn.addEventListener('click', function() {
       // 배열초기화
        numbers = [];

        document.querySelector("#numberInput").value = '';

        showNumbers();


       });

}