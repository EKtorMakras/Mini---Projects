import { dom } from './DOM.js';
import { seatsNumber } from './data.js';
import { randomNumberBetween, getDomElement, setObjectLs, getObjectLs } from './utils.js';


//  ================ Variables ================ //
let ticketPrice = Number(dom.movieSelect.value)


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  createSeats();
  populateUI();
  updateTicketCount();
  applyOccupiedSeats();
  loadEventListeners();
}


//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.bookingSeats.forEach(seat => {
    seat.addEventListener('click', (evt) => {
      onSeatClick(evt);
      updateTicketCount();
    })
  });

  dom.movieSelect.addEventListener('change', (evt) => {
    onMovieSelectChange(evt);
    updateTicketCount();
  })
}


//  ================ Create Seats ================ //
function createSeats() {
  for (let row = 0; row < seatsNumber.rows; row++) {
    const rowElement = document.createElement('div');
    rowElement.classList.add('row');

    for (let seat = 0; seat < seatsNumber.seatsPerRow; seat++) {
      const seatElement = document.createElement('div');
      seatElement.classList.add('booking__seat');
      rowElement.appendChild(seatElement);
    }

    dom.bookingSeatsWrapper.appendChild(rowElement);
  }

  dom.bookingSeats = getDomElement('.booking__seat', true); 
}

function applyOccupiedSeats() {
  const seatElements = document.querySelectorAll('.booking__seats .booking__seat');

  const totalSeats = seatElements.length;
  const upperLimit =  Math.floor(0.4 * totalSeats);
  const occupiedSeatsLimit = randomNumberBetween(5, upperLimit);

  const occupiedSeatIndices = [];

  while (occupiedSeatIndices.length < occupiedSeatsLimit) {
    const randomIndex = randomNumberBetween(0, totalSeats - 1);
    if (!occupiedSeatIndices.includes(randomIndex) && !seatElements[randomIndex].classList.contains('selected')) {
      occupiedSeatIndices.push(randomIndex);
    }
  }

  occupiedSeatIndices.forEach(index => {
    seatElements[index].classList.add('occupied');
  });
}



//  ================ Events ================ //
function onSeatClick(evt) {
  const selectedSeat = evt.target;

  if (selectedSeat.classList.contains('occupied')) return;
  
  else if (selectedSeat.classList.contains('selected')) {
    selectedSeat.classList.remove('selected');
  }

  else {
    selectedSeat.classList.add('selected');
  }
}

function onMovieSelectChange(evt) {
  ticketPrice = Number(evt.target.value);
  const selectedIndex = evt.target.selectedIndex;

  setObjectLs("selectedMovieIndex", selectedIndex);
  setObjectLs("ticketPrice", ticketPrice);

}


//  ================ General ================ //
function updateTicketCount() {
  const selectedSeats = getDomElement('.booking__seats .booking__seat.selected', true);
  const selectedSeatsCount = selectedSeats.length;

  const seriesIndex  = selectedSeats.map(seat => {
    return dom.bookingSeats.indexOf(seat);
  });

  setObjectLs('selectedSeats', seriesIndex);

  dom.count.textContent = selectedSeatsCount;
  dom.total.textContent = selectedSeatsCount * ticketPrice;
}

function populateUI() {
  const selectedSeats = getObjectLs('selectedSeats');

  if(selectedSeats && selectedSeats.length > 0) {
    dom.bookingSeats.forEach((seat, idx) => {
      if(selectedSeats.indexOf(idx) > -1){
        seat.classList.add('selected');
      }
    })
  }

  const selectedMovieIndex = getObjectLs('selectedMovieIndex');

  if(selectedMovieIndex) {
    dom.movieSelect.selectedIndex = selectedMovieIndex;
  }

  const selectedMovieTicketPrice = getObjectLs('ticketPrice');

  if(selectedMovieTicketPrice) {
    ticketPrice = Number(selectedMovieTicketPrice);
  }
}