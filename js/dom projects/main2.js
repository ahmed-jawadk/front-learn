let Question= document.getElementsByClassName("Question");
for( let i=0;i<Question.length;i++){
    Question[i].addEventListener('click',function(){
        this.classList.toggle('active');
    })
};




