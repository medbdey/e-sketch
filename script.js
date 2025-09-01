let container = document.getElementById('container');
let newGrid = document.getElementById('newGrid');
let divs = 17;

 let newContainer = document.createElement('div');
for (let i = 0; i < divs ; i++) {
   let div = document.createElement('div');
    container.appendChild(div);
    div.classList.add('divs');
    for (let i = 0; i < divs; i++) {
      let div = document.createElement('div');
    container.appendChild(div);
    div.classList.add('divs');
        
    }
};
newContainer.classList.add('container');
   document.body.appendChild(newContainer);
newGrid.addEventListener('click', ()=>{
   let squares =  prompt('how many squares?');
    for (let i = 0; i < Number(squares); i++) {
     let div = document.createElement('div');
   if(container.hasChildNodes){
    div.classList.add('divs');
    newContainer.appendChild(div);
 
    container.style.display = 'none'
    }
}
});
