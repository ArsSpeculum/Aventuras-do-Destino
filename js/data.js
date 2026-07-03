// --- ASSETS (sprites em SVG embutido) ---
const assets = {
    player: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%235d4037" d="M5 2h6v2H5z"/><path fill="%236d4c41" d="M4 3h1v3H4zm7 0h1v3h-1z"/><path fill="%23ffcc80" d="M5 4h6v3H5z"/><path fill="%23000000" d="M6 5h1v1H6zm3 0h1v1H9z"/><path fill="%23e0a96d" d="M5 6h6v1H5z"/><path fill="%231565c0" d="M4 7h8v4H4z"/><path fill="%231e88e5" d="M5 7h6v3H5z"/><path fill="%23ffcc80" d="M4 8h1v2H4zm7 0h1v2h-1z"/><path fill="%235d4037" d="M4 10h8v1H4z"/><path fill="%23455a64" d="M5 11h2v2H5zm4 0h2v2H9z"/><path fill="%23263238" d="M5 13h2v1H5zm4 0h2v1H9z"/></svg>`,
    armor_leather: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%238d6e63" d="M5 7h6v3H5z"/><path fill="%23a1887f" d="M5 7h6v1H5z"/><path fill="%236d4c41" d="M7 7h1v3H7z"/></svg>`,
    armor_iron: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%2390a4ae" d="M5 7h6v3H5z"/><path fill="%23cfd8dc" d="M5 7h6v1H5z"/><path fill="%23607d8b" d="M5 9h6v1H5z"/><path fill="%23eceff1" d="M6 8h1v1H6z"/></svg>`,
    armor_crystal: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%2300bcd4" d="M5 7h6v3H5z"/><path fill="%23b2ebf2" d="M5 7h6v1H5z"/><path fill="%230097a7" d="M5 9h6v1H5z"/><path fill="%23e0f7fa" d="M7 8h2v1H7z"/></svg>`,
    weapon_wooden: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%238d6e63" d="M12 5h1v5h-1z"/><path fill="%23a1887f" d="M11 9h3v1h-3z"/><path fill="%235d4037" d="M12 10h1v2h-1z"/></svg>`,
    weapon_iron: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23cfd8dc" d="M12 4h1v6h-1z"/><path fill="%23eceff1" d="M12 4h1v3h-1z"/><path fill="%23607d8b" d="M11 9h3v1h-3z"/><path fill="%235d4037" d="M12 10h1v2h-1z"/></svg>`,
    weapon_crystal: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%2380deea" d="M12 3h1v7h-1z"/><path fill="%23e0f7fa" d="M12 3h1v3h-1z"/><path fill="%23ffeb3b" d="M11 9h3v1h-3z"/><path fill="%235d4037" d="M12 10h1v2h-1z"/></svg>`,
    npc: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%235e35b1" d="M5 2h5v2H5z"/><path fill="%237e57c2" d="M4 3h7v1H4z"/><path fill="%23ffcc80" d="M6 4h4v2H6z"/><path fill="%23000000" d="M6 4h1v1H6zm2 0h1v1H8z"/><path fill="%23eeeeee" d="M6 6h4v1H6z"/><path fill="%23673ab7" d="M4 7h7v5H4z"/><path fill="%237e57c2" d="M5 7h5v3H5z"/><path fill="%23512da8" d="M4 12h2v1H4zm4 0h2v1H8z"/><path fill="%235d4037" d="M11 4h1v8h-1z"/><path fill="%23ffeb3b" d="M11 3h1v1h-1z"/></svg>`,
    vendor: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23795548" d="M5 2h6v1H5z"/><path fill="%23a1887f" d="M4 3h8v1H4z"/><path fill="%23ffcc80" d="M6 3h4v3H6z"/><path fill="%23000000" d="M6 4h1v1H6zm3 0h1v1H9z"/><path fill="%23e91e63" d="M4 6h8v4H4z"/><path fill="%23f06292" d="M5 6h6v2H5z"/><path fill="%238d6e63" d="M5 9h6v3H5z"/><path fill="%23ffd54f" d="M7 9h2v2H7z"/><path fill="%23607d8b" d="M5 12h2v1H5zm4 0h2v1H9z"/></svg>`,
    slime: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%230277bd" d="M3 9h10v3H3z"/><path fill="%230288d1" d="M4 7h8v3H4z"/><path fill="%2329b6f6" d="M5 5h6v3H5z"/><path fill="%2381d4fa" d="M6 5h3v1H6z"/><path fill="%23b3e5fc" d="M6 5h1v1H6z"/><path fill="%23ffffff" d="M6 8h1v1H6zm3 0h1v1H9z"/><path fill="%23083d77" d="M6 9h1v1H6zm3 0h1v1H9z"/><path fill="%230277bd" d="M7 10h2v1H7z"/></svg>`,
    golem: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23546e7a" d="M4 4h8v9H4z"/><path fill="%2378909c" d="M4 4h8v1H4zm-2 2h2v1H2zm12 0h2v1h-2z"/><path fill="%23607d8b" d="M2 6h2v4H2zm12 0h2v4h-2z"/><path fill="%23455a64" d="M4 12h8v1H4z"/><path fill="%23ffa726" d="M6 6h1v2H6zm3 0h1v2H9z"/><path fill="%2337474f" d="M7 9h2v1H7zm-1 2h1v1H6z"/></svg>`,
    crystal_spider: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%2326c6da" d="M3 5h2v1H3zm10 0h2v1h-2zM2 7h2v1H2zm12 0h2v1h-2zM3 10h2v1H3zm10 0h2v1h-2z"/><path fill="%2300acc1" d="M5 6h6v5H5z"/><path fill="%234dd0e1" d="M5 6h6v1H5z"/><path fill="%23006064" d="M5 10h6v1H5z"/><path fill="%23ffeb3b" d="M6 7h1v1H6zm3 0h1v1H9z"/><path fill="%23f44336" d="M7 8h2v2H7z"/></svg>`,
    crystal_golem: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%230d47a1" d="M4 3h8v10H4z"/><path fill="%231976d2" d="M4 3h8v1H4z"/><path fill="%2342a5f5" d="M5 4h6v2H5z"/><path fill="%2390caf9" d="M6 4h2v1H6z"/><path fill="%231565c0" d="M2 5h2v5H2zm12 0h2v5h-2z"/><path fill="%2342a5f5" d="M2 5h2v1H2zm12 0h2v1h-2z"/><path fill="%230d47a1" d="M4 12h8v1H4z"/><path fill="%23ffeb3b" d="M6 7h1v2H6zm3 0h1v2H9z"/><path fill="%23fff59d" d="M7 10h2v2H7z"/></svg>`,
    chest_closed: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%235d4037" d="M2 4h12v8H2z"/><path fill="%238d6e63" d="M3 6h10v5H3z"/><path fill="%23a1887f" d="M3 6h10v1H3z"/><path fill="%23bcaaa4" d="M2 4h12v2H2z"/><path fill="%235d4037" d="M2 4h1v8H2zm11 0h1v8h-1z"/><path fill="%23ffd54f" d="M7 7h2v3H7z"/><path fill="%23f9a825" d="M7 8h2v1H7z"/></svg>`,
    chest_open: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%235d4037" d="M2 6h12v6H2z"/><path fill="%238d6e63" d="M3 7h10v4H3z"/><path fill="%23bcaaa4" d="M1 2h14v2H1z"/><path fill="%23a1887f" d="M2 4h12v1H2z"/><path fill="%23212121" d="M3 6h10v2H3z"/><path fill="%23ffd54f" d="M6 8h4v2H6z"/></svg>`,
    grass: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%2343a047" d="M0 0h16v16H0z"/><path fill="%23388e3c" d="M2 3h1v2H2zm10 8h1v2h-1zM7 12h1v2H7zm5-9h1v2h-1z"/><path fill="%2366bb6a" d="M5 6h1v1H5zm9 4h1v1h-1zM1 11h1v1H1zm8-9h1v1H9z"/><path fill="%23fff176" d="M12 6h1v1h-1zM4 13h1v1H4z"/></svg>`,
    water: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%231565c0" d="M0 0h16v16H0z"/><path fill="%231e88e5" d="M0 4h16v6H0z"/><path fill="%2342a5f5" d="M0 10h16v4H0z"/><path fill="%2390caf9" d="M2 6h4v1H2zm8 3h4v1h-4zM3 12h3v1H3z"/><path fill="%23bbdefb" d="M9 2h3v1H9z"/></svg>`,
    temple_floor: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23616161" d="M0 0h16v16H0z"/><path fill="%239e9e9e" d="M1 1h6v6H1zm8 0h6v6H9zm-8 8h6v6H1zm8 0h6v6H9z"/><path fill="%23bdbdbd" d="M1 1h6v1H1zm8 0h6v1H9zm-8 8h6v1H1zm8 0h6v1H9z"/></svg>`,
    temple_wall: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23373737" d="M0 0h16v16H0z"/><path fill="%23616161" d="M1 1h6v3H1zm8 0h6v3H9zM5 5h6v3H5zM0 5h3v3H0zm13 0h3v3h-3zM1 9h6v3H1zm8 0h6v3H9zM5 13h6v2H5zM0 13h3v2H0zm13 0h3v2h-3z"/><path fill="%23757575" d="M1 1h6v1H1zm8 0h6v1H9zM1 9h6v1H1zm8 0h6v1H9z"/></svg>`,
    portal: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23212121" d="M0 0h16v16H0z"/><path fill="%23673ab7" d="M5 2h6v12H5z"/><path fill="%239575cd" d="M6 3h4v10H6z"/><path fill="%23d1c4e9" d="M7 5h2v6H7z"/><path fill="%23fff" d="M7 4h1v1H7zm2 8h1v1h-1z"/></svg>`,
    crystal_floor: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%234dd0e1" d="M0 0h16v16H0z"/><path fill="%2380deea" d="M0 0h8v8H0zm8 8h8v8H8z"/><path fill="%23b2ebf2" d="M2 2h3v3H2zm9 9h3v3h-3z"/><path fill="%23e0f7fa" d="M2 2h1v1H2zm9 9h1v1h-1z"/></svg>`,
    crystal_wall: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23004d40" d="M0 0h16v16H0z"/><path fill="%2300838f" d="M1 1h14v14H1z"/><path fill="%2300acc1" d="M3 3h4v4H3zm6 6h4v4H9z"/><path fill="%234dd0e1" d="M3 3h2v2H3zm6 6h2v2H9z"/><path fill="%23b2ebf2" d="M3 3h1v1H3z"/></svg>`,
    skeleton: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23eceff1" d="M5 2h6v5H5z"/><path fill="%23263238" d="M6 4h1v2H6zm3 0h1v2H9z"/><path fill="%23b0bec5" d="M6 6h4v1H6z"/><path fill="%23eceff1" d="M7 7h2v1H7z"/><path fill="%23cfd8dc" d="M4 8h8v4H4z"/><path fill="%23607d8b" d="M6 9h1v2H6zm3 0h1v2H9z"/><path fill="%23eceff1" d="M3 8h1v3H3zm9 0h1v3h-1z"/><path fill="%23b0bec5" d="M5 12h2v2H5zm4 0h2v2H9z"/></svg>`,
    ghost: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23cfd8dc" d="M5 3h6v9H5z"/><path fill="%23eceff1" d="M6 2h4v1H6zm-1 1h1v9H5zm6-1h1v10h-1z"/><path fill="%23b0bec5" d="M6 12h1v2H6zm2 0h1v2H8zm2 0h1v2h-1z"/><path fill="%23263238" d="M6 5h1v2H6zm3 0h1v2H9z"/><path fill="%2390a4ae" d="M7 8h2v1H7z"/></svg>`,
    mason: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23795548" d="M5 2h6v1H5z"/><path fill="%23c5a687" d="M5 3h6v3H5z"/><path fill="%23ff7043" d="M5 6h6v5H5z"/><path fill="%238d6e63" d="M6 7h4v3H6z"/><path fill="%23c5a687" d="M4 6h1v3H4zm7 0h1v3h-1z"/><path fill="%23607d8b" d="M5 11h2v2H5zm4 0h2v2H9z"/><path fill="%239e9e9e" d="M11 4h2v1h-2zm1 1h1v3h-1z"/></svg>`,
    crypt_floor: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%2337474f" d="M0 0h16v16H0z"/><path fill="%23455a64" d="M0 0h8v8H0zM8 8h8v8H8z"/></svg>`,
    crypt_wall: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23212121" d="M0 0h16v16H0z"/><path fill="%23303030" d="M0 0h16v1H0zm0 8h16v1H0z"/><path fill="%23424242" d="M0 1h8v7H0zm8 1h8v7H8zM0 9h8v7H0zm8 1h8v7H8z"/></svg>`,
    bat: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%233e2723" d="M1 5h4v4H1zm10 0h4v4h-4z"/><path fill="%234e342e" d="M2 4h2v1H2zm10 0h2v1h-2z"/><path fill="%235d4037" d="M6 6h4v5H6z"/><path fill="%23fff" d="M6 5h1v1H6zm3 0h1v1H9z"/><path fill="%23000" d="M6 7h1v1H6zm3 0h1v1H9z"/><path fill="%237b1fa2" d="M7 11h2v1H7z"/></svg>`,
    wolf: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23616161" d="M3 7h9v4H3z"/><path fill="%23757575" d="M10 6h4v4h-4z"/><path fill="%23616161" d="M10 5h1v1H10zm3 0h1v1H13z"/><path fill="%23f44336" d="M12 7h1v1H12z"/><path fill="%23424242" d="M13 9h2v1H13z"/><path fill="%23424242" d="M4 11h1v2H4zm3 0h1v2H7zm3 0h1v2H10z"/><path fill="%239e9e9e" d="M2 6h2v2H2z"/></svg>`,
    cultist: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23311b92" d="M5 2h6v3H5z"/><path fill="%23000000" d="M6 4h4v2H6z"/><path fill="%23f44336" d="M6 4h1v1H6zm3 0h1v1H9z"/><path fill="%234527a0" d="M4 6h8v7H4z"/><path fill="%23b71c1c" d="M7 6h2v6H7z"/><path fill="%23311b92" d="M5 13h2v1H5zm4 0h2v1H9z"/></svg>`,
    toad: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23558b2f" d="M3 8h10v4H3z"/><path fill="%237cb342" d="M4 7h8v1H4z"/><path fill="%23558b2f" d="M4 6h2v2H4zm6 0h2v2H10z"/><path fill="%23ffffff" d="M4 6h1v1H4zm6 0h1v1H10z"/><path fill="%23000000" d="M5 6h1v1H5zm6 0h1v1H11z"/><path fill="%2333691e" d="M4 12h2v1H4zm6 0h2v1H10z"/><path fill="%239ccc65" d="M6 9h1v1H6zm3 1h1v1H9z"/></svg>`,

    // --- Ícones de item (Fase 9 — miniaturas p/ Inventário, Loja e Status) ---
    icon_small_potion: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="6" y="1" width="4" height="2" fill="%235d4037"/><rect x="6" y="3" width="4" height="2" fill="%23b0bec5"/><rect x="4" y="5" width="8" height="9" fill="%23cfd8dc"/><rect x="5" y="6" width="6" height="7" fill="%23e53935"/><rect x="6" y="7" width="1" height="1" fill="%23ffffff"/></svg>`,
    icon_mana_potion: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="6" y="1" width="4" height="2" fill="%235d4037"/><rect x="6" y="3" width="4" height="2" fill="%23b0bec5"/><rect x="4" y="5" width="8" height="9" fill="%23cfd8dc"/><rect x="5" y="6" width="6" height="7" fill="%231e88e5"/><rect x="6" y="7" width="1" height="1" fill="%23ffffff"/></svg>`,
    icon_wooden_sword: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="7" y="1" width="2" height="9" fill="%238d6e63"/><rect x="7" y="1" width="1" height="3" fill="%23a1887f"/><rect x="4" y="10" width="8" height="2" fill="%235d4037"/><rect x="7" y="12" width="2" height="3" fill="%235d4037"/><rect x="6" y="15" width="4" height="1" fill="%233e2723"/></svg>`,
    icon_iron_sword: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="7" y="1" width="2" height="9" fill="%23cfd8dc"/><rect x="7" y="1" width="1" height="3" fill="%23eceff1"/><rect x="4" y="10" width="8" height="2" fill="%23607d8b"/><rect x="7" y="12" width="2" height="3" fill="%235d4037"/><rect x="6" y="15" width="4" height="1" fill="%2337474f"/></svg>`,
    icon_crystal_sword: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="7" y="1" width="2" height="9" fill="%2380deea"/><rect x="7" y="1" width="1" height="3" fill="%23e0f7fa"/><rect x="4" y="10" width="8" height="2" fill="%23ffeb3b"/><rect x="7" y="12" width="2" height="3" fill="%235d4037"/><rect x="6" y="15" width="4" height="1" fill="%2300838f"/></svg>`,
    icon_leather_armor: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="5" y="4" width="6" height="1" fill="%23a1887f"/><rect x="5" y="5" width="6" height="7" fill="%238d6e63"/><rect x="5" y="12" width="6" height="1" fill="%236d4c41"/><rect x="7" y="5" width="2" height="7" fill="%236d4c41"/></svg>`,
    icon_iron_armor: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="5" y="4" width="6" height="1" fill="%23cfd8dc"/><rect x="5" y="5" width="6" height="7" fill="%2390a4ae"/><rect x="5" y="12" width="6" height="1" fill="%23607d8b"/><rect x="7" y="5" width="2" height="7" fill="%23607d8b"/></svg>`,
    icon_crystal_armor: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="5" y="4" width="6" height="1" fill="%23b2ebf2"/><rect x="5" y="5" width="6" height="7" fill="%2300bcd4"/><rect x="5" y="12" width="6" height="1" fill="%230097a7"/><rect x="7" y="5" width="2" height="7" fill="%230097a7"/></svg>`,
    icon_rock_shard: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="6" y="2" width="3" height="3" fill="%238d6e63"/><rect x="5" y="5" width="5" height="4" fill="%23a1887f"/><rect x="7" y="9" width="3" height="4" fill="%236d4c41"/><rect x="8" y="4" width="2" height="2" fill="%23bcaaa4"/></svg>`,
    icon_power_ring: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="6" y="2" width="4" height="4" fill="%23e53935"/><rect x="7" y="3" width="1" height="1" fill="%23ffffff"/><rect x="5" y="8" width="6" height="2" fill="%23ffd54f"/><rect x="5" y="12" width="6" height="2" fill="%23ffd54f"/><rect x="5" y="8" width="2" height="6" fill="%23ffd54f"/><rect x="9" y="8" width="2" height="6" fill="%23ffd54f"/></svg>`,
    icon_vitality_amulet: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="7" y="1" width="2" height="2" fill="%23b0bec5"/><rect x="7" y="3" width="2" height="3" fill="%236d4c41"/><rect x="5" y="6" width="6" height="7" fill="%231b5e20"/><rect x="6" y="7" width="4" height="5" fill="%2343a047"/><rect x="7" y="8" width="1" height="1" fill="%23a5d6a7"/></svg>`,
    icon_guard_gauntlet: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="5" y="11" width="6" height="3" fill="%23607d8b"/><rect x="5" y="7" width="6" height="4" fill="%2390a4ae"/><rect x="5" y="5" width="2" height="3" fill="%2390a4ae"/><rect x="8" y="4" width="2" height="4" fill="%2390a4ae"/><rect x="10" y="5" width="2" height="3" fill="%2390a4ae"/><rect x="6" y="8" width="1" height="1" fill="%23eceff1"/></svg>`,
};
const imageCache = {};

const allItems = {
    'small_potion': { name: "Poção Pequena", description: "Restaura 30 HP.", type: "consumable", effect: { hp: 30 }, price: 20, sellPrice: 5, icon: 'icon_small_potion' },
    'mana_potion': { name: "Poção de Mana", description: "Restaura 25 MP.", type: "consumable", effect: { mp: 25 }, price: 30, sellPrice: 8, icon: 'icon_mana_potion' },
    'wooden_sword': { name: "Espada de Madeira", description: "Ataque +5.", type: "weapon", effect: { damage: 5 }, price: 50, sellPrice: 10, icon: 'icon_wooden_sword' },
    'iron_sword': { name: "Espada de Ferro", description: "Ataque +12.", type: "weapon", effect: { damage: 12 }, price: 150, sellPrice: 30, icon: 'icon_iron_sword' },
    'crystal_sword': { name: "Espada de Cristal", description: "Ataque +25. Brilha com uma luz interior.", type: "weapon", effect: { damage: 25 }, price: 1000, sellPrice: 250, icon: 'icon_crystal_sword' },
    'leather_armor': { name: "Armadura de Couro", description: "Defesa +5.", type: "armor", effect: { defense: 5 }, price: 100, sellPrice: 25, icon: 'icon_leather_armor' },
    'iron_armor': { name: "Armadura de Ferro", description: "Defesa +10.", type: "armor", effect: { defense: 10 }, price: 300, sellPrice: 75, icon: 'icon_iron_armor' },
    'crystal_armor': { name: "Armadura de Cristal", description: "Defesa +18. Forjada com fragmentos da caverna.", type: "armor", effect: { defense: 18 }, price: 800, sellPrice: 200, icon: 'icon_crystal_armor' },
    'rock_shard': { name: "Fragmento de Pedra", description: "Um material estranho.", type: "material", price: 1, sellPrice: 1, icon: 'icon_rock_shard' },
    'power_ring': { name: "Anel de Poder", description: "Acessório. Ataque +8, mas Defesa -3.", type: "accessory", effect: { damage: 8, defense: -3 }, price: 400, sellPrice: 100, icon: 'icon_power_ring' },
    'vitality_amulet': { name: "Amuleto de Vitalidade", description: "Acessório. HP máximo +30, mas Ataque -2.", type: "accessory", effect: { maxHp: 30, damage: -2 }, price: 450, sellPrice: 110, icon: 'icon_vitality_amulet' },
    'guard_gauntlet': { name: "Manopla de Guarda", description: "Acessório. Defesa +8, mas Ataque -3.", type: "accessory", effect: { defense: 8, damage: -3 }, price: 400, sellPrice: 100, icon: 'icon_guard_gauntlet' }
};

// element: usado pelo sistema de fraquezas. Magia com elemento causa
// dano extra contra inimigos com a fraqueza correspondente.
const spells = {
    'fireball': { name: "Bola de Fogo", cost: 10, damage: 25, type: 'damage', element: 'fire', status: { type: 'burn', turns: 2, damage: 6 } },
    'ice': { name: "Lança de Gelo", cost: 12, damage: 28, type: 'damage', element: 'ice' },
    'bolt': { name: "Raio", cost: 14, damage: 32, type: 'damage', element: 'lightning', status: { type: 'stun', turns: 1, chance: 0.35 } },
    'heal': { name: "Curar", cost: 8, heal: 40, type: 'heal' },
    'empower': { name: "Fortalecer", cost: 12, type: 'buff', buff: { type: 'attack', amount: 8, turns: 3 } }
};

// Magias aprendidas automaticamente ao atingir cada nível (progressão).
const spellUnlocks = {
    2: 'ice',
    4: 'bolt'
};

// Árvore de habilidades: ao atingir esses níveis, o jogador escolhe um ramo.
const skillChoices = {
    3: { title: "Caminho do Herói — Nível 3", options: [
        { branch: 'warrior', name: "Guerreiro", desc: "Aprende Fortalecer (buff de ataque) e Ataque base +2." },
        { branch: 'mage', name: "Mago", desc: "Poder mágico +6 e MP máximo +15." }
    ]},
    5: { title: "Caminho do Herói — Nível 5", options: [
        { branch: 'warrior', name: "Guerreiro", desc: "HP máximo +25 e Defesa base +3." },
        { branch: 'mage', name: "Mago", desc: "Poder mágico +8 e MP máximo +25." }
    ]}
};

// Metadados das missões, usados pelo Diário (tecla Q).
const questData = {
    defeatGolem: { name: "O Guardião do Templo", desc: "Derrote o Golem de Pedra que guarda o antigo templo a leste." },
    clearRuins: { name: "Tesouro das Ruínas", desc: "Limpe as Ruínas Antigas, a noroeste da floresta, derrotando seus guardiões." },
    clearSwamp: { name: "O Pântano Sombrio", desc: "Drene o perigo do Pântano (acessível pela Caverna de Cristal) derrotando suas criaturas." },
    bringShards: { name: "Os Fragmentos do Pedreiro", desc: "Traga 3 Fragmentos de Pedra ao Pedreiro da floresta. Golens de pedra os deixam cair." },
    clearCrypt: { name: "A Cripta Esquecida", desc: "Purifique a Cripta Esquecida (portal no fundo do Pântano), derrotando seus mortos-vivos." }
};

// Conquistas: desbloqueadas por marcos do jogo, listadas no Diário (Q).
const achievementsData = {
    firstBlood: { name: "Primeiro Sangue", desc: "Vença seu primeiro combate." },
    level5: { name: "Veterano", desc: "Alcance o nível 5." },
    explorer: { name: "Explorador", desc: "Visite todas as seis regiões." },
    allSide: { name: "Faz-tudo", desc: "Conclua todas as missões secundárias." },
    rich: { name: "Pequeno Tesouro", desc: "Acumule 1000 de ouro." },
    crystalSword: { name: "Lenda do Reino", desc: "Recupere a Espada de Cristal." }
};

// Dificuldade: multiplica HP e dano dos inimigos. "Fácil" é o balanço atual.
const DIFFICULTY = {
    easy:   { name: 'Fácil',   enemyHp: 1.0, enemyDmg: 1.0 },
    normal: { name: 'Normal',  enemyHp: 1.4, enemyDmg: 1.35 },
    hard:   { name: 'Difícil', enemyHp: 1.9, enemyDmg: 1.7 }
};

// weakness: elemento ao qual o inimigo é vulnerável (+50% de dano mágico).
const enemyTypes = {
    slime: {
        name: 'Slime Aquático',
        hp: 50, maxHp: 50, damage: 5, defense: 2,
        xpReward: 25, goldReward: 5, itemDrop: 'small_potion',
        speed: 1.5, aggroRadius: TILE_SIZE * 4,
        weakness: 'lightning',
        amphibious: true // sai da água livremente, além do chão normal
    },
    golem: {
        name: 'Golem de Pedra',
        hp: 120, maxHp: 120, damage: 12, defense: 8,
        xpReward: 50, goldReward: 25, itemDrop: 'rock_shard',
        speed: 1, aggroRadius: TILE_SIZE * 3,
        weakness: 'ice'
    },
    crystal_spider: {
        name: 'Aranha de Cristal',
        hp: 75, maxHp: 75, damage: 12, defense: 4,
        xpReward: 55, goldReward: 18, itemDrop: 'small_potion',
        speed: 2.2, aggroRadius: TILE_SIZE * 5,
        weakness: 'fire',
        inflicts: { type: 'poison', turns: 2, damage: 4, chance: 0.5 },
        flies: true // escala paredes/teto da caverna, ignora colisão de parede
    },
    crystal_golem: {
        name: 'Golem de Cristal',
        hp: 230, maxHp: 230, damage: 22, defense: 14,
        xpReward: 400, goldReward: 250, itemDrop: null,
        speed: 0.8, aggroRadius: TILE_SIZE * 4,
        isBoss: true, weakness: 'fire', canDefend: true, canCharge: true,
        // bossDrop: item garantido ao vencer; triggersEnding: dispara a tela de FIM
        // (quando o Ato 2 existir, mover triggersEnding para o chefe final).
        bossDrop: 'crystal_sword', triggersEnding: true
    },
    skeleton: {
        name: 'Esqueleto Guardião',
        hp: 90, maxHp: 90, damage: 14, defense: 6,
        xpReward: 70, goldReward: 22, itemDrop: 'mana_potion',
        speed: 1.8, aggroRadius: TILE_SIZE * 4,
        weakness: 'fire'
    },
    bat: {
        name: 'Morcego das Cavernas',
        hp: 45, maxHp: 45, damage: 9, defense: 2,
        xpReward: 35, goldReward: 8, itemDrop: 'small_potion',
        speed: 2.6, aggroRadius: TILE_SIZE * 5,
        weakness: 'lightning',
        flies: true // voa livremente, ignora colisão de parede
    },
    wolf: {
        name: 'Lobo Cinzento',
        hp: 40, maxHp: 40, damage: 8, defense: 2,
        xpReward: 28, goldReward: 7, itemDrop: 'small_potion',
        speed: 2.4, aggroRadius: TILE_SIZE * 5,
        weakness: 'fire'
    },
    cultist: {
        name: 'Cultista das Ruínas',
        hp: 70, maxHp: 70, damage: 13, defense: 4,
        xpReward: 50, goldReward: 20, itemDrop: 'mana_potion',
        speed: 1.6, aggroRadius: TILE_SIZE * 4,
        weakness: 'lightning', canHeal: true
    },
    toad: {
        name: 'Sapo Venenoso',
        hp: 85, maxHp: 85, damage: 10, defense: 5,
        xpReward: 50, goldReward: 16, itemDrop: 'small_potion',
        speed: 1.2, aggroRadius: TILE_SIZE * 4,
        weakness: 'ice',
        inflicts: { type: 'poison', turns: 2, damage: 4, chance: 0.5 }
    }
};

const gameMaps = {
    forest: {
        layout: [
            'WWWWWWWWWWWWWWWWWWWWWWWWW',
            'EGGGGGGGGWWWWGGGGGGGGGGGW',
            'WGGGGGGGGWWWWWWGGGGGGGGGW',
            'WGGGGGGGGWWWWWGGGGGGGGGGW',
            'WGGGGGGGGGGGGGGGGGGGGGGGW',
            'WGGGGWWWWGGGGWWWWGGGGGGGW',
            'WGGGGWWWWGGGGWWWWGGGGGGGW',
            'WGGGGGGGGGGGGGGGGGGGGGGGW',
            'WGGWWWGGGGGGGGGGWWWGGGGGW',
            'WGGWWWGGGGGGGGGGWWWGGGGGW',
            'WGGGGGGGGGGGGGGGGGGGGGGGP',
            'WGGGGGGGGGGGGGGGGGGGGGGGW',
            'WGGGGGGWWWWWWWWWWGGGGGGGW',
            'WGGGGGGWWWWWWWWWWGGGGGGGW',
            'WGGGGGGGGGGGGGGGGGGGGGGGW',
            'WWWWWWWWWWWWWWWWWWWWWWWWW'
        ],
        npcs: [
            { x: TILE_SIZE * 10, y: TILE_SIZE * 5, type: 'npc', role: 'sage', dialogue: ["Olá, aventureiro!", "Um golem de pedra guarda o antigo templo a leste, pelo portal roxo.", "Dica: cada inimigo teme um elemento. O golem de pedra detesta o gelo.", "Há também Ruínas Antigas no canto NOROESTE, bem ao lado de onde você acordou — outro portal roxo. Guardam um tesouro, mas golens vigiam.", "Derrote o golem do templo e serás recompensado com ouro e uma boa lâmina!"], dialogueIndex: 0 },
            { x: TILE_SIZE * 18, y: TILE_SIZE * 4, type: 'mason', role: 'mason', dialogue: [], dialogueIndex: 0 }
        ],
        enemies: [
            { id: 'slime1', x: TILE_SIZE * 15, y: TILE_SIZE * 13, type: 'slime', isAlive: true },
            { id: 'slime2', x: TILE_SIZE * 20, y: TILE_SIZE * 4, type: 'slime', isAlive: true },
            { id: 'slime3', x: TILE_SIZE * 5, y: TILE_SIZE * 13, type: 'slime', isAlive: true },
            { id: 'wolf1', x: TILE_SIZE * 8, y: TILE_SIZE * 11, type: 'wolf', isAlive: true },
            { id: 'wolf2', x: TILE_SIZE * 18, y: TILE_SIZE * 7, type: 'wolf', isAlive: true }
        ],
        chests: [
            { id: 'chest1', x: TILE_SIZE * 22, y: TILE_SIZE * 1, isOpen: false, gold: 60, item: 'leather_armor' }
        ],
        exits: {
            'P': { map: 'temple', x: 2, y: 10 },
            'E': { map: 'ruins', x: 1, y: 8, notify: 'Você entra nas Ruínas Antigas...' }
        }
    },
    temple: {
        layout: [
            'XXXXXXXXXXXXXXXXXXXXXXXXX',
            'XFFFFFFFFWFWFWFWFWFWWFFFE',
            'XFWWWWWWFWFWFWFWFWFWWFWFX',
            'XFWFFFWFWFFFWFWFWFWFFFWFX',
            'XFWFWFWFWFWFWFWFWWWFWFWFX',
            'XFWFWFWFWFWFFFFFWFWFWFWFX',
            'XFWFWFWFWWWWWWWFWFWFWWWFX',
            'XFWFWFFFFFFFFFWFFFFFWFWFX',
            'XFWFWFWWWWWFWFWFWWWFWFWFX',
            'XFWFWFWFWFWFWFWFWFWFWFWFX',
            'PFFFFFFFFFWFWFWFWFWFWFWFX',
            'XFWWWWWWWFWFWFWWWFWFWFWFX',
            'XFWFFFFFWFWFFFFFWFWFWFWFX',
            'XFWFWWWFWWWWWWWFWFWWWFWFX',
            'XFWFFFFFFFFFFFFFFFFFFFFFX',
            'XXXXXXXXXXXXXXXXXXXXXXXXX'
        ],
        npcs: [
            { x: TILE_SIZE * 20, y: TILE_SIZE * 2, type: 'vendor', role: 'vendor', dialogue: ["Precisa de algo, aventureiro?"], dialogueIndex: 0 }
        ],
        enemies: [
            { id: 'golem1', x: TILE_SIZE * 15, y: TILE_SIZE * 8, type: 'golem', isAlive: true }
        ],
        chests: [
            { id: 'chest1', x: TILE_SIZE * 2, y: TILE_SIZE * 2, isOpen: false, gold: 120, item: 'small_potion' }
        ],
        shopItems: ['small_potion', 'mana_potion', 'iron_sword', 'iron_armor', 'guard_gauntlet'],
        exits: {
            'P': { map: 'forest', x: 22, y: 10 },
            'E': { map: 'cave', x: 1, y: 13, notify: 'Você entrou na caverna de cristal...' }
        }
    },
    cave: {
        layout: [
            'CCCCCCCCCCCCCCCCCCCCCCCCC',
            'PcccccccccccccccccccccccC',
            'CcCCCCCcCCCCcCCCCCCCCCCcC',
            'CccccccCcccccccccccccccCC',
            'CcCCCcCCCCCCCCCCCCCCCCcCC',
            'CccccccccccccccccccccccCC',
            'CCCCCCCCCCcCCCCCCCCCCcCCC',
            'CcccccccccccccccccccccccC',
            'CccCCCCCCCCCCCCCCCCCccccC',
            'CcccccccccccccccccccccccC',
            'CCCCCCCCCCCCCCCCCCCCccccC',
            'CccccccccccccccccccccCcCC',
            'CcCCCCCCCCCCCCCCCCCCCCcCC',
            'EcccccccccccccccccccccccC',
            'CcccccccccccccccccccccccC',
            'CCCCCCCCCCCCCCCCCCCCCCCCC'
        ],
        npcs: [],
        enemies: [
            { id: 'spider1', x: TILE_SIZE * 4, y: TILE_SIZE * 11, type: 'crystal_spider', isAlive: true },
            { id: 'spider2', x: TILE_SIZE * 20, y: TILE_SIZE * 10, type: 'crystal_spider', isAlive: true, elite: true },
            { id: 'spider3', x: TILE_SIZE * 12, y: TILE_SIZE * 2, type: 'crystal_spider', isAlive: true },
            { id: 'bat1', x: TILE_SIZE * 10, y: TILE_SIZE * 7, type: 'bat', isAlive: true },
            { id: 'bat2', x: TILE_SIZE * 16, y: TILE_SIZE * 5, type: 'bat', isAlive: true },
            { id: 'c_golem1', x: TILE_SIZE * 22, y: TILE_SIZE * 1, type: 'crystal_golem', isAlive: true }
        ],
        chests: [
            { id: 'cave_chest1', x: TILE_SIZE * 2, y: TILE_SIZE * 8, isOpen: false, gold: 150, item: 'mana_potion' }
        ],
        exits: {
            'E': { map: 'temple', x: 22, y: 1 },
            'P': { map: 'swamp', x: 1, y: 1, notify: 'Você se embrenha no Pântano Sombrio...' }
        }
    },
    ruins: {
        layout: [
            'XXXXXXXXXXXXXXXXXXXXXXXXX',
            'XFFFFFFFFFFFFFFFFFFFFFFFX',
            'XFXXXXXFXXXXXFXXXXXFXXXFX',
            'XFXFFFFFFFFFFFFFFFFFFFXFX',
            'XFXFXXXXXXXXXXXXXXXXXFXFX',
            'XFXFXFFFFFFFFFFFFFFXFXFFX',
            'XFXFXFXXXXXXXXXXXFFXFXXFX',
            'XFFFXFXFFFFFFFFFXFFXFFFFX',
            'PFXXXFXFXXXXXXXFXFXXXXFFX',
            'XFXFFFXFXFFFFFXFXFFFFFFFX',
            'XFXFXXXXXFXXXFXFXXXXXFXFX',
            'XFXFFFFFFFFFFFFFFFFFFFXFX',
            'XFXXXXXXXXXXXXXXXXXXXFXFX',
            'XFFFFFFFFFFFFFFFFFFFFFFFX',
            'XFFFFFFFFFFFFFFFFFFFFFFFX',
            'XXXXXXXXXXXXXXXXXXXXXXXXX'
        ],
        npcs: [],
        enemies: [
            { id: 'r_golem1', x: TILE_SIZE * 12, y: TILE_SIZE * 1, type: 'golem', isAlive: true },
            { id: 'r_golem2', x: TILE_SIZE * 21, y: TILE_SIZE * 13, type: 'golem', isAlive: true, elite: true },
            { id: 'r_slime1', x: TILE_SIZE * 12, y: TILE_SIZE * 14, type: 'slime', isAlive: true },
            { id: 'r_cultist1', x: TILE_SIZE * 5, y: TILE_SIZE * 1, type: 'cultist', isAlive: true },
            { id: 'r_cultist2', x: TILE_SIZE * 18, y: TILE_SIZE * 13, type: 'cultist', isAlive: true }
        ],
        chests: [
            { id: 'ruins_chest1', x: TILE_SIZE * 22, y: TILE_SIZE * 1, isOpen: false, gold: 250, item: 'power_ring' }
        ],
        exits: {
            'P': { map: 'forest', x: 2, y: 3 }
        }
    },
    swamp: {
        layout: [
            'WWWWWWWWWWWWWWWWWWWWWWWWW',
            'PGGGGGGWWWGGGGGGGWWWGGGGW',
            'WGGWWGGGGGGWWGGGGGGGGGGGW',
            'WGGWWGGWWGGWWGGWWWGGGWWGW',
            'WGGGGGGWWGGGGGGWWGGGGWWGW',
            'WWWGGGGGGGGGGWGGGGGGGGGGW',
            'WGGGGWWWGGWWWWGGGWWGGGGGW',
            'WGGGGWGGGGWGGGGGGWWGGGGGW',
            'WGGWWWGGGGWGGWWGGGGGGWWGW',
            'WGGGGGGGWWWGGWWGGGGGGWWGW',
            'WWGGGGGGGGGGGGGGGGGGGGGGW',
            'WGGGGWWWGGGWWWGGGWWWGGGGW',
            'WGGWWWGGGGGWGGGGGWGGGGGGW',
            'WGGGGGGGWWGGGGWWGGGGGGGGW',
            'WGGGGGGGGGGGGGGGGGEGGGGGW',
            'WWWWWWWWWWWWWWWWWWWWWWWWW'
        ],
        npcs: [],
        enemies: [
            { id: 's_spider1', x: TILE_SIZE * 20, y: TILE_SIZE * 1, type: 'crystal_spider', isAlive: true },
            { id: 's_spider2', x: TILE_SIZE * 13, y: TILE_SIZE * 14, type: 'crystal_spider', isAlive: true },
            { id: 's_slime1', x: TILE_SIZE * 3, y: TILE_SIZE * 13, type: 'slime', isAlive: true },
            { id: 's_toad1', x: TILE_SIZE * 8, y: TILE_SIZE * 5, type: 'toad', isAlive: true },
            { id: 's_toad2', x: TILE_SIZE * 17, y: TILE_SIZE * 9, type: 'toad', isAlive: true }
        ],
        chests: [
            { id: 'swamp_chest1', x: TILE_SIZE * 22, y: TILE_SIZE * 14, isOpen: false, gold: 200, item: 'mana_potion' }
        ],
        exits: {
            'P': { map: 'cave', x: 1, y: 1 },
            'E': { map: 'crypt', x: 1, y: 1, notify: 'Você desce à Cripta Esquecida...' }
        }
    },
    crypt: {
        layout: [
            'KKKKKKKKKKKKKKKKKKKKKKKKK',
            'PkkkkkkkkkkkkkkkkkkkkkkkK',
            'KkKKKKKKKKKKkKKKKKKKKKKkK',
            'KkkkkkkkkkkkkkkkkkkkkkkkK',
            'KkKKKKKKKKKkKKKKKKKKKKKkK',
            'KkkkkkkkkkkkkkkkkkkkkkkkK',
            'KkKKKKKKKKKKKKKKKKKKKKKkK',
            'KkkkkkkkkkkkkkkkkkkkkkkkK',
            'KkKKKKKKKKKKkKKKKKKKKKKkK',
            'KkkkkkkkkkkkkkkkkkkkkkkkK',
            'KkKKKKKKKKKkKKKKKKKKKKKkK',
            'KkkkkkkkkkkkkkkkkkkkkkkkK',
            'KkKKKKKKKKKKKKKKKKKKKKKkK',
            'KkkkkkkkkkkkkkkkkkkkkkkkK',
            'KkkkkkkkkkkkkkkkkkkkkkkkK',
            'KKKKKKKKKKKKKKKKKKKKKKKKK'
        ],
        npcs: [
            { x: TILE_SIZE * 12, y: TILE_SIZE * 13, type: 'ghost', role: 'ghost', dialogue: ["Outro vivo nestas profundezas...", "Os Esqueletos Guardiões aqui temem o fogo — uma Bola de Fogo os reduz a cinzas.", "Liberte estas almas e a cripta enfim descansará."], dialogueIndex: 0 }
        ],
        enemies: [
            { id: 'crypt_skel1', x: TILE_SIZE * 12, y: TILE_SIZE * 7, type: 'skeleton', isAlive: true },
            { id: 'crypt_skel2', x: TILE_SIZE * 20, y: TILE_SIZE * 3, type: 'skeleton', isAlive: true, elite: true },
            { id: 'crypt_skel3', x: TILE_SIZE * 5, y: TILE_SIZE * 11, type: 'skeleton', isAlive: true },
            { id: 'crypt_golem1', x: TILE_SIZE * 23, y: TILE_SIZE * 13, type: 'golem', isAlive: true }
        ],
        chests: [
            { id: 'crypt_chest1', x: TILE_SIZE * 23, y: TILE_SIZE * 1, isOpen: false, gold: 300, item: 'small_potion' }
        ],
        exits: {
            'P': { map: 'swamp', x: 12, y: 13 }
        }
    }
};
