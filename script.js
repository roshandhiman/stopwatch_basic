const start=document.querySelector(".start");
const stop=document.querySelector(".stop");
const reset=document.querySelector(".reset");
const time=document.querySelector(".display");
let hour=0;
let mint=0;
let sec=0;
let timer;
function updatetime(){
    sec++;
    if(sec==60){
        mint++;
        sec=0;
        if(mint == 60){
            hour++;
            mint=0;
        }
    }time.textContent=String(hour).padStart(2, "0") + ":" +
    String(mint).padStart(2, "0") + ":" +
    String(sec).padStart(2, "0");
}
start.addEventListener("click", function(){
    if (!timer) {
        timer = setInterval(updatetime, 1000);
    }
});
stop.addEventListener("click",function(){
    clearInterval(timer);
    timer = null;

})
reset.addEventListener("click",function(){
    clearInterval(timer);
    timer=null;
    hour = 0;
    mint = 0;
    sec = 0;
    time.textContent =
        String(hour).padStart(2, "0") + ":" +
        String(mint).padStart(2, "0") + ":" +
        String(sec).padStart(2, "0");
});