function showOutput(){
   const cardbody = document.getElementById("card-body");

   // input box create 
   const input = document.createElement("input");
   input.type = "text";
   input.className = "form-control mt-2";
   input.placeholder = "Write your note ...";

   // delete icon 
   const deleteIcon = document.createElement("i");
   deleteIcon.className = "bi bi-trash3-fill ms-2"; // Bootstrap icon 

   //save button
    const saveBtn = document.createElement("button");
    saveBtn.className = "btn btn-light";
    saveBtn.textContent = "Save";
    saveBtn.style.backgroundColor = "gold";
    saveBtn.style.color = "white";

    const wrapper = document.createElement("div");
   wrapper.className = "d-flex align-items-center mt-2";

   wrapper.appendChild(input);
   wrapper.appendChild(deleteIcon);
    wrapper.appendChild(saveBtn);

   cardbody.appendChild(wrapper);

      deleteIcon.onclick = function(){
       cardbody.removeChild(wrapper);
   }
   saveBtn.onclick = function(){
    input.disabled = true; 
    saveBtn.disabled = true; 
     alert("Note saved: " + input.value);
}

        const noteText = document.createElement("p");

        wrapper.appendChild(noteText);

}
