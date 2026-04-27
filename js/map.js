/* ============================================
   INNER EARTH — Interactive Map Logic
   ============================================ */

const Map = {
  init() {
    this.setupMarkers();
    this.setupTooltip();
    this.setupLocationList();
  },

  setupMarkers() {
    const markers = document.querySelectorAll('.map-marker');
    markers.forEach(marker => {
      marker.addEventListener('mouseenter', (e) => this.showTooltip(e, marker));
      marker.addEventListener('mouseleave', () => this.hideTooltip());
      marker.addEventListener('click', (e) => this.showTooltip(e, marker));
    });
  },

  showTooltip(event, marker) {
    const tooltip = document.getElementById('map-tooltip');
    if (!tooltip) return;

    const id = marker.dataset.id;
    const location = SITE_DATA.mapLocations.find(l => l.id === id);
    if (!location) return;

    const typeLabels = {
      entrance: 'Entrance Point',
      region: 'Inner Earth Region',
      cave: 'Underground Cave'
    };

    tooltip.innerHTML = `
      <div class="tooltip-type ${location.type}">${typeLabels[location.type]}</div>
      <h4>${location.icon} ${location.name}</h4>
      <p>${location.desc}</p>
    `;

    // Position tooltip near marker
    const svgWrapper = marker.closest('.map-svg-wrapper');
    if (svgWrapper) {
      const rect = svgWrapper.getBoundingClientRect();
      const markerRect = marker.getBoundingClientRect();
      
      let left = markerRect.left - rect.left + markerRect.width / 2;
      let top = markerRect.top - rect.top - 10;

      // Keep tooltip within bounds
      tooltip.style.left = left + 'px';
      tooltip.style.top = top + 'px';
      tooltip.style.transform = 'translate(-50%, -100%)';
    }

    tooltip.classList.add('active');
  },

  hideTooltip() {
    const tooltip = document.getElementById('map-tooltip');
    if (tooltip) {
      tooltip.classList.remove('active');
    }
  },

  setupLocationList() {
    const items = document.querySelectorAll('.location-item');
    items.forEach(item => {
      item.addEventListener('click', () => {
        const id = item.dataset.id;
        const marker = document.querySelector(`.map-marker[data-id="${id}"]`);
        if (marker) {
          // Highlight the marker
          marker.classList.add('highlight');
          setTimeout(() => marker.classList.remove('highlight'), 2000);
        }
      });
    });
  }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.map-container')) {
    Map.init();
  }
});