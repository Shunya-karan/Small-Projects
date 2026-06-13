function updateClock(){
    const clock = document.getElementById('Clock');
    const now =  new Date();
    let hours = now.getHours();
    // const meridiem = hours>=12?"PM":"AM";
    // hours = hours%12||12;
    hours = hours.toString().padStart(2,0)
    const minute = now.getMinutes().toString().padStart(2,0);
    const second = now.getSeconds().toString().padStart(2,0);
    
    clock.textContent = `${hours}:${minute}:${second}`;

}

updateClock();
setInterval(updateClock,1000);