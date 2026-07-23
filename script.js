function addTask(){

    var a = document.getElementById("task");
    var b = document.getElementById("list");

    if(a.value==""){
        alert("Enter Task");
        return;
    }

    var c = document.createElement("li");

    var e = document.createElement("span");
    e.innerHTML = a.value;

    var d = document.createElement("button");
    d.innerHTML = "Delete";

    var f = document.createElement("button");
    f.innerHTML = "Edit";

    d.onclick = function(){
        c.remove();
    }

    f.onclick = function(){

        var x = prompt("Edit Task",e.innerHTML);

        if(x!=null && x!=""){
            e.innerHTML = x;
        }

    }

    c.appendChild(e);
    c.appendChild(f);
    c.appendChild(d);

    b.appendChild(c);

    a.value="";
}