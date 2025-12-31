var parentEle = document.querySelector('#parent')
var btnAction = document.querySelector('#action')
var iconEle = document.querySelector('#icon')

btnAction.addEventListener('click',()=>{
    if(btnAction.innerHTML === 'ON'){
        parentEle.classList.remove('light-off')
        parentEle.classList.add('light-on')
        btnAction.innerHTML = 'OFF'
        iconEle.classList.remove('ri-lightbulb-line')
        iconEle.classList.add('ri-lightbulb-flash-fill')
    }else{
        parentEle.classList.remove('light-on')
        parentEle.classList.add('light-off')
        btnAction.innerHTML = 'ON'
        iconEle.classList.remove('ri-lightbulb-flash-fill')
        iconEle.classList.add('ri-lightbulb-line')

    }
    
})