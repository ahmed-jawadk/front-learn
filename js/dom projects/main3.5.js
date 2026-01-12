let startStopBtn = document.querySelector("#startStopBtn");
let resetbrtn= document.querySelector("#resetBtn");
seconds=0;
minutes=0;
hours=0;
timerStatus="stopped";
leadingHours=0;
leadingMinutes=0;
leadingSeconds=0;
timerInterval=null;
function stopWatch(){
    seconds++;
  if(seconds/60===1){
    seconds=0;
    minutes++;
    if(minutes/60===1){
        minutes=0;
        hours++;
    }
  }  
  if(seconds<10){
    leadingSeconds='0'+seconds.toString();
  }
  if(minutes<10){
    leadingMinutes='0'+minutes.toString();
  }
  if(hours<10){
    leadingHours='0'+hours.toString();
  }
  let displayTimer=(
  document.getElementById("timer").innerHTML=leadingHours+":"+leadingMinutes+":"+leadingSeconds);
}
startStopBtn.addEventListener('click',function(){
    if(timerStatus==="stopped"){
        timerInterval=window.setInterval(stopWatch,1000);
        timerStatus="started";
        document.getElementById("startStopBtn").innerHTML=`<i class="fa-solid fa-pause" id="pause"></i>`;
    }

    else{
     window.clearInterval(timerInterval);
     timerStatus="stopped";
     document.getElementById("startStopBtn").innerHTML=`<i class="fa-solid fa-play" id="play"></i>`;   
    }
    });
    resetbrtn.addEventListener('click',function(){
       window.clearInterval(timerInterval);
       seconds=0;
       minutes=0;
       hours=0;
       document.getElementById("timer").innerHTML="00:00:00";
        

    });


