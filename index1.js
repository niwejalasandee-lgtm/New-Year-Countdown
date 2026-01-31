//days hours minutes seconds
//01 Jan 00:00
let cDate;
let cHour;
let cMin;
let cSec;
let cMonth;
let daysleft;
let cYear;
let daysPerYear;
let daysPerFeb;

var interval = window.setInterval(function(){
    var cDate = new Date();
    cHour = cDate.getHours();
    cMin = cDate.getMinutes();
    cSec = cDate.getSeconds();
    cDay = cDate.getDate();
    cMonth = cDate.getMonth() +1;
    cYear = cDate.getFullYear();

    if (cYear % 4 == 0) {
        daysPerYear = 366;
        daysPerFeb = 29;
    } else{
        daysPerYear = 365;
        daysPerFeb = 28;
    }

    switch (cMonth){
        case 1:
            daysleft = daysPerYear;
            break;
        case 2:
            daysleft = daysPerYear - 31;
            break;
        case 3:
            daysleft = daysPerYear - (31+daysPerFeb) ;
            break;
        case 4:
            daysleft = daysPerYear - (31+daysPerFeb+31);
            break;
        case 5:
            daysleft = daysPerYear - (92+daysPerFeb);
            break;
        case 6:
            daysleft = daysPerYear - (123+daysPerFeb);
            break;
        case 7:
            daysleft = daysPerYear - (153+daysPerFeb);
            break;
        case 8:
            daysleft = daysPerYear - (184+daysPerFeb);
            break;
        case 9:
            daysleft = daysPerYear - (215+daysPerFeb);
            break;
        case 10:
            daysleft = daysPerYear - (245+daysPerFeb);
            break;
        case 11:
            daysleft = daysPerYear - (276+daysPerFeb);
            break;
        case 12:
            daysleft = daysPerYear - (306+daysPerFeb);
            break;
    }

    document.getElementById('seconds').innerHTML = 60-cSec;
    document.getElementById('minutes').innerHTML = 60-cMin;
    document.getElementById('hours').innerHTML = 24-cHour;
    document.getElementById('days').innerHTML = daysleft-cDay;
},1000);