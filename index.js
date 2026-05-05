function updateTotal(roomId, change, pricePerNight) {
    const roomsElement = document.getElementById(`rooms-${roomId}`);
    const totalElement = document.getElementById(`total-${roomId}`);
    
    let currentRooms = parseInt(roomsElement.innerText);
    currentRooms += change;
    if (currentRooms < 1) currentRooms = 1;

    roomsElement.innerText = currentRooms;
    const newTotal = currentRooms * pricePerNight;
    totalElement.innerText = newTotal;
}