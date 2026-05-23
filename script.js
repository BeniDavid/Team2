const searchForm = document.getElementById('searchForm');
const locationInput = document.getElementById('location');
const checkinInput = document.getElementById('checkin');
const checkoutInput = document.getElementById('checkout');
const guestsInput = document.getElementById('guests');
const searchMessage = document.getElementById('searchMessage');
const roomCards = Array.from(document.querySelectorAll('.room-card'));
const filters = document.querySelectorAll('.filter-control input');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const clearFilters = document.getElementById('clearFilters');
const noResults = document.getElementById('noResults');

const filterState = {
  types: new Set(),
  amenities: new Set(),
  maxPrice: Number(priceRange.value),
};

function updatePriceLabel() {
  priceValue.textContent = `Up to ₹${priceRange.value}`;
}

function getRoomData(card) {
  return {
    type: card.dataset.type,
    amenities: card.dataset.amenities.split(','),
    price: Number(card.dataset.price),
    guests: Number(card.dataset.guests),
  };
}

function applyFilters() {
  const activeTypes = filterState.types;
  const activeAmenities = filterState.amenities;
  const priceLimit = filterState.maxPrice;

  let visibleCount = 0;

  roomCards.forEach((card) => {
    const room = getRoomData(card);
    const typeMatch = activeTypes.size === 0 || activeTypes.has(room.type);
    const priceMatch = room.price <= priceLimit;
    const amenitiesMatch = Array.from(activeAmenities).every((amenity) => room.amenities.includes(amenity));

    if (typeMatch && priceMatch && amenitiesMatch) {
      card.style.display = 'grid';
      visibleCount += 1;
    } else {
      card.style.display = 'none';
    }
  });

  noResults.style.display = visibleCount === 0 ? 'block' : 'none';
}

function resetFilters() {
  filters.forEach((input) => {
    if (input.type === 'checkbox') {
      input.checked = false;
    }
  });
  filterState.types.clear();
  filterState.amenities.clear();
  filterState.maxPrice = Number(priceRange.value = 20000);
  updatePriceLabel();
  applyFilters();
}

function updateSearchMessage() {
  const locationText = locationInput.value.trim() || 'Any destination';
  const checkinText = checkinInput.value || 'Any date';
  const checkoutText = checkoutInput.value || 'Any date';
  const guestsText = guestsInput.value || '2 Guests';

  searchMessage.textContent = `Showing rooms for ${locationText} · ${checkinText} to ${checkoutText} · ${guestsText}`;
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  updateSearchMessage();
  applyFilters();
});

filters.forEach((input) => {
  input.addEventListener('change', () => {
    if (input.name === 'roomType') {
      if (input.checked) {
        filterState.types.add(input.value);
      } else {
        filterState.types.delete(input.value);
      }
    }

    if (input.name === 'amenity') {
      if (input.checked) {
        filterState.amenities.add(input.value);
      } else {
        filterState.amenities.delete(input.value);
      }
    }

    applyFilters();
  });
});

priceRange.addEventListener('input', () => {
  filterState.maxPrice = Number(priceRange.value);
  updatePriceLabel();
  applyFilters();
});

clearFilters.addEventListener('click', () => {
  resetFilters();
});

updatePriceLabel();
applyFilters();
