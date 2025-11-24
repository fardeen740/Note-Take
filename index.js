 const addBtn = document.querySelector(".add-btn");
 const dropDownContent = document.querySelector(".dropdown-content");
 const colors = document.querySelectorAll(".color");
 const noteContainer = document.querySelector(".notes-container");
 const menu = document.querySelector(".menu");
 const submit = document.querySelector(".submit");
 const textArea = document.querySelector(".desc-task");
 let selectColor = '';
 //Animations
 addBtn.addEventListener("click",()=>{
     addBtn.classList.toggle("rotate");
     dropDownContent.classList.toggle("show");
     colors.forEach((color,index)=>{
         color.classList.toggle("slide");
         color.style.transition = `transform ${index + 2}s`;
     });
 });
 // End
 
 //Functionality
 
 function createNote(noteColor,noteContent){
     const date = new Date();
     const dateData = [date.getFullYear(),date.getMonth(),date.getDate()];
     const note = document.createElement("div");
     note.classList.add("note");
     note.classList.add(`${noteColor}`);
     const h2 = document.createElement("h2");
     h2.classList.add("note-content");
     h2.append(noteContent);
     const div = document.createElement("div");
     div.classList.add("date");
     const p = document.createElement("p");
     p.append(`${dateData[2]}/ ${dateData[1]}/ ${dateData[0]}`);
     div.append(p);
     note.append(h2);
     note.append(div);
     console.log(note);
    return note;
 }
 function colorSelector(){
    colors.forEach((color)=>{
        color.addEventListener('click',(event)=>{
            const noteColor = event.target.classList[1];
            selectColor = noteColor;
            openMenu();
        });
    }); 
 }
 colorSelector();
 
 
  function openMenu(){
     menu.classList.toggle("showMenu");
     submit.addEventListener("click",submitHandler);
 }
 function submitHandler(event){
    event.preventDefault();
    const noteCon = textArea.value;
    const userNote = createNote(selectColor,noteCon);
    console.log(noteCon);
    noteContainer.append(userNote);
    closeMenu();
 }

function closeMenu(){
    menu.classList.toggle("showMenu");
    submit.removeEventListener("click",submitHandler);
}



 