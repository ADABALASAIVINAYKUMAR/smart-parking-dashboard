fetch('data.json')
.then(response=>response.json())
.then(data=>{

document.getElementById("available").innerHTML=data.available;
document.getElementById("occupied").innerHTML=data.occupied;

document.getElementById("slot1").innerHTML=data.slot1;
document.getElementById("slot2").innerHTML=data.slot2;
document.getElementById("slot3").innerHTML=data.slot3;
document.getElementById("slot4").innerHTML=data.slot4;

});
