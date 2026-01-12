document.getElementById("phoneNum").addEventListener("input",(event)=>{
    const regex= /^\(?(\d{3})\)?[-. ]?(\d{3})[-.  ]?(\d{4})$/g;
    const input=document.getElementById("phoneNum");
    const format=document.querySelector(".phoneFormat");
    const phone= input.value;
    const found=regex.test(phone);

})