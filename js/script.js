// Region Wise Cases Chart

const regionChart = document.getElementById('regionChart');

if(regionChart){

new Chart(regionChart, {

type:'bar',

data:{
labels:[
'Tirupati Urban',
'Renigunta',
'Chandragiri',
'Srikalahasti',
'Puttur'
],

datasets:[{
label:'Cases',
data:[120,80,60,40,20]
}]
}

});

}


// Drug Distribution Chart

const drugChart = document.getElementById('drugChart');

if(drugChart){

new Chart(drugChart, {

type:'pie',

data:{
labels:[
'Ganja',
'Heroin',
'MDMA',
'Other'
],

datasets:[{
data:[60,20,10,10]
}]
}

});

}


// Monthly Ganja Seizures Chart

const monthlyChart =
document.getElementById('monthlySeizureChart');

if(monthlyChart){

new Chart(monthlyChart,{

type:'line',

data:{

labels:[
'Jan',
'Feb',
'Mar',
'Apr',
'May',
'Jun',
'Jul',
'Aug',
'Sep',
'Oct',
'Nov',
'Dec'
],

datasets:[{

label:'KG Seized',

data:[
22,
35,
28,
41,
50,
46,
55,
60,
58,
65,
72,
86
],

borderColor:'green',
backgroundColor:'rgba(0,128,0,0.2)',
borderWidth:3,
fill:true

}]

},

options:{
responsive:true,
maintainAspectRatio:false
}

});

}