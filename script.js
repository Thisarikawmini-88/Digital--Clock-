function updateClock() {
    const now = new Date();
    
    // Welaawa update kirima
    const timeString = now.toLocaleTimeString();
    document.getElementById('time').textContent = timeString;
    
    // Dinaya update kirima
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString(undefined, dateOptions);
    document.getElementById('date').textContent = dateString;
}

// Sek 1kin 1kata welaawa update wenna
setInterval(updateClock, 1000);

// Pagew eka load wuu gaman welaawa pennanawa
updateClock();