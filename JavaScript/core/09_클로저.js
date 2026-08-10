//클로저
// 내부 함수가 외부 함수의 변수를 기억하고 접근할 수 있는 상태
// 외부 함수의 실행이 종료되어 메모리에서 사라져도, 내부함수가 살아있는 한(실행중) 참조하는 변수는 계속 유지



function getCounter() {
    let count = 0;
    
    function increase() {
        count++;
        return count

        
    }

    return increase;
}

const run = getCounter();
// => getCounter 실행 후 increase함수 반환
console.log(run()); 
console.log(run());
//-> 함수실행은 종료되었으나 카운트 변수는 유지됨 그래서 호출시 1씩 증가됨

const run2 = getCounter();
console.log(run2());

//독립된 렉시컬 환경 -> 겟카운터 호출시 매번 새로운 렉시컬환경이 생성

//getter, setter 패턴 적용
//여러개의 클로저 함수를 객체 형태로 반환하여 인터페이스 제공
function createStore(init = 0) {
    let value = init;

    return {
        get: () => value,
        set: (v) => { value = v;},
        increase: () => {
            value++;
            return value
        }
    }
}


const store = createStore(10);
// store -> {get: 함수, set: 함수, increate: 함수}
console.log(store.get());
store.increase();
console.log(store.get());
store.set(100);
console.log(store.get());
























