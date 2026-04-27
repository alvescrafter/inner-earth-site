/* ============================================
   INNER EARTH — Cross-Page Search
   ============================================ */

const Search = {
  init() {
    this.bindInput();
  },

  bindInput() {
    const input = document.getElementById('search-input');
    if (input) {
      input.addEventListener('input', Utils.debounce((e) => {
        this.handleSearch(e.target.value);
      }, 200));
    }
  },

  handleSearch(query) {
    const resultsContainer = document.getElementById('search-results');
    if (!resultsContainer) return;

    if (!query || query.length < 2) {
      resultsContainer.innerHTML = '<div class="search-no-results">Type at least 2 characters to search...</div>';
      return;
    }

    const results = this.searchAll(query);

    if (results.length === 0) {
      resultsContainer.innerHTML = `<div class="search-no-results">No results found for "${query}"</div>`;
      return;
    }

    // Group by category
    const grouped = {};
    results.forEach(r => {
      if (!grouped[r.category]) grouped[r.category] = [];
      grouped[r.category].push(r);
    });

    let html = '';
    const categoryLabels = {
      creatures: '🧬 Creatures',
      regions: '🗺️ Regions',
      cultures: '🧙 Cultures & Beings',
      meditation: '🧘 Meditation',
      sources: '📚 Sources'
    };

    for (const [cat, items] of Object.entries(grouped)) {
      html += `<div class="search-category">${categoryLabels[cat] || cat}</div>`;
      items.forEach(item => {
        html += `
          <a href="${item.url}" class="search-result-item">
            <span class="result-icon">${item.icon}</span>
            <div class="result-content">
              <h4>${Utils.highlightText(item.name, query)}</h4>
              <p>${Utils.highlightText(Utils.truncate(item.desc), query)}</p>
            </div>
          </a>
        `;
      });
    }

    resultsContainer.innerHTML = html;
  },

  searchAll(query) {
    const q = query.toLowerCase();
    const results = [];

    // Search creatures
    SITE_DATA.creatures.forEach(c => {
      const text = `${c.name} ${c.shortDesc} ${c.details.join(' ')}`.toLowerCase();
      if (text.includes(q)) {
        results.push({
          category: 'creatures',
          name: c.name,
          desc: c.shortDesc,
          icon: c.icon,
          url: `creatures.html#${c.id}`
        });
      }
    });

    // Search regions
    SITE_DATA.regions.forEach(r => {
      const text = `${r.name} ${r.shortDesc} ${r.details.join(' ')}`.toLowerCase();
      if (text.includes(q)) {
        results.push({
          category: 'regions',
          name: r.name,
          desc: r.shortDesc,
          icon: r.icon,
          url: `regions.html#${r.id}`
        });
      }
    });

    // Search cultures
    SITE_DATA.cultures.forEach(c => {
      const text = `${c.name} ${c.shortDesc} ${c.details.join(' ')}`.toLowerCase();
      if (text.includes(q)) {
        results.push({
          category: 'cultures',
          name: c.name,
          desc: c.shortDesc,
          icon: c.icon,
          url: `cultures.html#${c.id}`
        });
      }
    });

    // Search meditation
    SITE_DATA.meditation.forEach(m => {
      const text = `${m.name} ${m.shortDesc} ${m.details.join(' ')}`.toLowerCase();
      if (text.includes(q)) {
        results.push({
          category: 'meditation',
          name: m.name,
          desc: m.shortDesc,
          icon: m.icon,
          url: `cultures.html#${m.id}`
        });
      }
    });

    // Search sources
    SITE_DATA.sources.forEach(s => {
      const text = `${s.title} ${s.description}`.toLowerCase();
      if (text.includes(q)) {
        results.push({
          category: 'sources',
          name: s.title,
          desc: s.description,
          icon: s.icon,
          url: `sources.html#${s.id}`
        });
      }
    });

    return results.slice(0, 20); // Limit results
  }
};

document.addEventListener('DOMContentLoaded', () => Search.init());