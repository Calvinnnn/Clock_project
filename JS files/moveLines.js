


setInterval(() => {
    const date = new Date();
    let hours = date.getHours() % 12;  
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    
    let hours_rotation = 90 + (30 * hours) + (0.5 * minutes); 
    let minutes_rotation = 90 + (6 * minutes);   
    let seconds_rotation = 90 + (6 * seconds);   

    let hour_hand = document.querySelector('.hour_hand');
    let minutes_hand = document.querySelector('.minutes_hand');
    let seconds_hand = document.querySelector('.seconds_hand');
    
    hour_hand.style.transform = `rotate(${hours_rotation}deg)`;
    minutes_hand.style.transform = `rotate(${minutes_rotation}deg)`;
    seconds_hand.style.transform = `rotate(${seconds_rotation}deg)`;
}, 1000);