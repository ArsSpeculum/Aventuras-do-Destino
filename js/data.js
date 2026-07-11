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
    // Fase 16: sprite-base da Aventureira (cabelo ruivo, bandana, túnica verde-mar).
    // O torso ocupa as MESMAS linhas do herói (y7–10) para os overlays de armadura/arma servirem.
    player_f: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%236d2c1b" d="M5 1h6v2H5z"/><path fill="%23a3492f" d="M5 1h3v1H5z"/><path fill="%236d2c1b" d="M4 2h1v5H4zm7 0h1v5h-1z"/><path fill="%23c62828" d="M5 3h6v1H5z"/><path fill="%23ffcc80" d="M5 4h6v3H5z"/><path fill="%23000000" d="M6 5h1v1H6zm3 0h1v1H9z"/><path fill="%23e0a96d" d="M5 6h6v1H5z"/><path fill="%2300695c" d="M4 7h8v4H4z"/><path fill="%2326a69a" d="M5 7h6v3H5z"/><path fill="%23ffcc80" d="M4 8h1v2H4zm7 0h1v2h-1z"/><path fill="%235d4037" d="M4 10h8v1H4z"/><path fill="%23004d40" d="M4 11h8v1H4z"/><path fill="%23ffcc80" d="M5 12h2v1H5zm4 0h2v1H9z"/><path fill="%23263238" d="M5 13h2v1H5zm4 0h2v1H9z"/></svg>`,
    // Chapelaria de classe (camada sobre o herói, escolhida no nível 3)
    head_warrior: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23c62828" d="M7 0h2v1H7z"/><path fill="%2390a4ae" d="M5 1h6v1H5zM4 2h8v2H4z"/><path fill="%23cfd8dc" d="M5 2h2v1H5z"/><path fill="%2378909c" d="M4 4h1v2H4zm7 0h1v2h-1z"/></svg>`,
    head_mage: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%235e35b1" d="M7 0h2v1H7zM6 1h4v1H6z"/><path fill="%23673ab7" d="M5 2h6v1H5z"/><path fill="%23ffca28" d="M7 2h1v1H7z"/><path fill="%234527a0" d="M3 3h10v1H3z"/></svg>`,
    // Fase 16: chapelaria da Aventureira — capuz de caçadora (com pena) e chapéu de bruxa.
    head_hunter: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23ef6c00" d="M11 0h1v2h-1z"/><path fill="%232e7d32" d="M5 1h6v1H5zM4 2h8v2H4z"/><path fill="%2343a047" d="M5 2h2v1H5z"/><path fill="%231b5e20" d="M4 4h1v2H4zm7 0h1v2h-1z"/></svg>`,
    head_witch: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%234a148c" d="M8 0h1v1H8zM7 1h3v1H7z"/><path fill="%236a1b9a" d="M5 2h6v1H5z"/><path fill="%23ff8f00" d="M6 2h1v1H6z"/><path fill="%2338006b" d="M2 3h12v1H2z"/></svg>`,
    tree: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%2343a047" d="M0 0h16v16H0z"/><path fill="%231b5e20" d="M4 1h8v2H4zM2 3h12v5H2zM3 8h10v2H3z"/><path fill="%232e7d32" d="M5 2h4v2H5zM3 4h6v3H3z"/><path fill="%2366bb6a" d="M5 3h2v1H5zm5 2h2v1h-2z"/><path fill="%235d4037" d="M7 10h2v4H7z"/><path fill="%233e2723" d="M7 13h2v1H7z"/></svg>`,
    mud: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%234e463b" d="M0 0h16v16H0z"/><path fill="%23413a30" d="M2 3h3v2H2zm9 7h3v2h-3zM6 11h3v2H6zm6-9h2v2h-2z"/><path fill="%23675c4b" d="M5 6h2v1H5zm8 4h2v1h-2zM2 12h2v1H2z"/><path fill="%23556b2f" d="M10 5h2v1h-2zM3 9h2v1H3z"/></svg>`,
    crystal_floor: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%234dd0e1" d="M0 0h16v16H0z"/><path fill="%2380deea" d="M0 0h8v8H0zm8 8h8v8H8z"/><path fill="%23b2ebf2" d="M2 2h3v3H2zm9 9h3v3h-3z"/><path fill="%23e0f7fa" d="M2 2h1v1H2zm9 9h1v1h-1z"/></svg>`,
    crystal_wall: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23004d40" d="M0 0h16v16H0z"/><path fill="%2300838f" d="M1 1h14v14H1z"/><path fill="%2300acc1" d="M3 3h4v4H3zm6 6h4v4H9z"/><path fill="%234dd0e1" d="M3 3h2v2H3zm6 6h2v2H9z"/><path fill="%23b2ebf2" d="M3 3h1v1H3z"/></svg>`,
    skeleton: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23eceff1" d="M5 2h6v5H5z"/><path fill="%23263238" d="M6 4h1v2H6zm3 0h1v2H9z"/><path fill="%23b0bec5" d="M6 6h4v1H6z"/><path fill="%23eceff1" d="M7 7h2v1H7z"/><path fill="%23cfd8dc" d="M4 8h8v4H4z"/><path fill="%23607d8b" d="M6 9h1v2H6zm3 0h1v2H9z"/><path fill="%23eceff1" d="M3 8h1v3H3zm9 0h1v3h-1z"/><path fill="%23b0bec5" d="M5 12h2v2H5zm4 0h2v2H9z"/></svg>`,
    ghost: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23cfd8dc" d="M5 3h6v9H5z"/><path fill="%23eceff1" d="M6 2h4v1H6zm-1 1h1v9H5zm6-1h1v10h-1z"/><path fill="%23b0bec5" d="M6 12h1v2H6zm2 0h1v2H8zm2 0h1v2h-1z"/><path fill="%23263238" d="M6 5h1v2H6zm3 0h1v2H9z"/><path fill="%2390a4ae" d="M7 8h2v1H7z"/></svg>`,
    mason: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23607d8b" d="M5 1h6v1H5zM4 2h8v1H4z"/><path fill="%23c5a687" d="M5 3h6v3H5z"/><path fill="%23000000" d="M6 4h1v1H6zm3 0h1v1H9z"/><path fill="%236d4c41" d="M6 5h4v1H6z"/><path fill="%23ff7043" d="M4 6h8v5H4z"/><path fill="%238d6e63" d="M5 7h6v4H5z"/><path fill="%23c5a687" d="M3 7h1v3H3zm9 0h1v3h-1z"/><path fill="%239e9e9e" d="M12 5h2v2h-2z"/><path fill="%23757575" d="M12 6h2v1h-2z"/><path fill="%23eceff1" d="M2 5h1v3H2z"/><path fill="%23607d8b" d="M5 11h2v2H5zm4 0h2v2H9z"/><path fill="%23263238" d="M5 13h2v1H5zm4 0h2v1H9z"/></svg>`,
    crypt_floor: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%2337474f" d="M0 0h16v16H0z"/><path fill="%23455a64" d="M0 0h8v8H0zM8 8h8v8H8z"/></svg>`,
    crypt_wall: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23212121" d="M0 0h16v16H0z"/><path fill="%23303030" d="M0 0h16v1H0zm0 8h16v1H0z"/><path fill="%23424242" d="M0 1h8v7H0zm8 1h8v7H8zM0 9h8v7H0zm8 1h8v7H8z"/></svg>`,
    bat: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%233e2723" d="M1 5h4v4H1zm10 0h4v4h-4z"/><path fill="%234e342e" d="M2 4h2v1H2zm10 0h2v1h-2z"/><path fill="%235d4037" d="M6 6h4v5H6z"/><path fill="%23fff" d="M6 5h1v1H6zm3 0h1v1H9z"/><path fill="%23000" d="M6 7h1v1H6zm3 0h1v1H9z"/><path fill="%237b1fa2" d="M7 11h2v1H7z"/></svg>`,
    wolf: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23616161" d="M3 7h9v4H3z"/><path fill="%23757575" d="M10 6h4v4h-4z"/><path fill="%23616161" d="M10 5h1v1H10zm3 0h1v1H13z"/><path fill="%23f44336" d="M12 7h1v1H12z"/><path fill="%23424242" d="M13 9h2v1H13z"/><path fill="%23424242" d="M4 11h1v2H4zm3 0h1v2H7zm3 0h1v2H10z"/><path fill="%239e9e9e" d="M2 6h2v2H2z"/></svg>`,
    cultist: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23311b92" d="M5 2h6v3H5z"/><path fill="%23000000" d="M6 4h4v2H6z"/><path fill="%23f44336" d="M6 4h1v1H6zm3 0h1v1H9z"/><path fill="%234527a0" d="M4 6h8v7H4z"/><path fill="%23b71c1c" d="M7 6h2v6H7z"/><path fill="%23311b92" d="M5 13h2v1H5zm4 0h2v1H9z"/></svg>`,
    toad: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23558b2f" d="M3 8h10v4H3z"/><path fill="%237cb342" d="M4 7h8v1H4z"/><path fill="%23558b2f" d="M4 6h2v2H4zm6 0h2v2H10z"/><path fill="%23ffffff" d="M4 6h1v1H4zm6 0h1v1H10z"/><path fill="%23000000" d="M5 6h1v1H5zm6 0h1v1H11z"/><path fill="%2333691e" d="M4 12h2v1H4zm6 0h2v1H10z"/><path fill="%239ccc65" d="M6 9h1v1H6zm3 1h1v1H9z"/></svg>`,

    // --- Ato 2, Fase 10: Picos Congelados ---
    snow: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23eceff1" d="M0 0h16v16H0z"/><path fill="%23ffffff" d="M2 2h3v1H2zm9 3h3v1h-3zM4 11h3v1H4zm8 3h2v1h-2z"/><path fill="%23cfd8dc" d="M6 5h1v1H6zm7 4h1v1h-1zM2 8h1v1H2zm8-6h1v1h-1z"/><path fill="%23b3e5fc" d="M9 7h1v1H9zM3 13h1v1H3zm11-8h1v1h-1z"/></svg>`,
    ice_wall: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%230d3b66" d="M0 0h16v16H0z"/><path fill="%231565c0" d="M1 1h14v14H1z"/><path fill="%234fc3f7" d="M2 2h5v5H2zm7 7h5v5H9z"/><path fill="%2381d4fa" d="M9 2h5v5H9zM2 9h5v5H2z"/><path fill="%23e1f5fe" d="M2 2h2v2H2zm7 7h2v2H9z"/><path fill="%23b3e5fc" d="M9 2h2v1H9zM2 9h2v1H2z"/></svg>`,
    white_wolf: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23eceff1" d="M3 7h9v4H3z"/><path fill="%23fafafa" d="M10 6h4v4h-4z"/><path fill="%23eceff1" d="M10 5h1v1h-1zm3 0h1v1h-1z"/><path fill="%234fc3f7" d="M12 7h1v1h-1z"/><path fill="%23b0bec5" d="M13 9h2v1h-2z"/><path fill="%23b0bec5" d="M4 11h1v2H4zm3 0h1v2H7zm3 0h1v2h-1z"/><path fill="%23cfd8dc" d="M2 6h2v2H2z"/></svg>`,
    ice_elemental: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%234fc3f7" d="M6 1h4v4H6z"/><path fill="%23e1f5fe" d="M7 1h2v1H7z"/><path fill="%2381d4fa" d="M5 5h6v6H5z"/><path fill="%23b3e5fc" d="M6 5h2v2H6z"/><path fill="%2301579b" d="M6 7h1v2H6zm3 0h1v2H9z"/><path fill="%234fc3f7" d="M1 6h3v2H1zm11 0h3v2h-3z"/><path fill="%23e1f5fe" d="M2 6h1v1H2zm11 0h1v1h-1z"/><path fill="%2381d4fa" d="M5 11h2v3H5zm4 0h2v3H9z"/><path fill="%234fc3f7" d="M6 14h1v1H6zm3 0h1v1H9z"/></svg>`,
    harpy: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%238d6e63" d="M1 4h4v3H1zm10 0h4v3h-4z"/><path fill="%23a1887f" d="M2 3h3v1H2zm9 0h3v1h-3z"/><path fill="%23bcaaa4" d="M1 7h2v1H1zm12 0h2v1h-2z"/><path fill="%235d4037" d="M6 2h4v1H6z"/><path fill="%23ffcc80" d="M6 3h4v3H6z"/><path fill="%23000000" d="M7 4h1v1H7zm2 0h1v1H9z"/><path fill="%236d4c41" d="M6 6h4v5H6z"/><path fill="%238d6e63" d="M7 7h2v3H7z"/><path fill="%23ffb74d" d="M6 11h1v2H6zm3 0h1v2H9z"/></svg>`,
    hermit: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23455a64" d="M5 2h6v2H5z"/><path fill="%23607d8b" d="M4 3h8v2H4z"/><path fill="%23ffcc80" d="M6 4h4v2H6z"/><path fill="%23000000" d="M6 5h1v1H6zm3 0h1v1H9z"/><path fill="%23eceff1" d="M6 6h4v2H6z"/><path fill="%2337474f" d="M4 7h8v5H4z"/><path fill="%23546e7a" d="M5 8h6v3H5z"/><path fill="%23263238" d="M4 12h2v1H4zm4 0h2v1H8z"/><path fill="%235d4037" d="M12 3h1v9h-1z"/><path fill="%234fc3f7" d="M12 2h1v1h-1z"/></svg>`,

    // --- Ato 2, Fase 11: Fortaleza Incandescente ---
    // Tiles próprios: 'o' = chão de obsidiana (andável), 'O' = parede de obsidiana, 'L' = lava (parede visual).
    obsidian_floor: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23212121" d="M0 0h16v16H0z"/><path fill="%23303030" d="M0 0h8v8H0zm8 8h8v8H8z"/><path fill="%23424242" d="M2 2h2v2H2zm9 9h2v2h-2z"/><path fill="%23ff7043" d="M6 5h1v1H6zm4 6h1v1h-1z"/></svg>`,
    obsidian_wall: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23000000" d="M0 0h16v16H0z"/><path fill="%23263238" d="M1 1h6v6H1zm8 0h6v6H9zm-8 8h6v6H1zm8 0h6v6H9z"/><path fill="%23455a64" d="M1 1h6v1H1zm8 0h6v1H9z"/><path fill="%23bf360c" d="M7 4h2v1H7zm-4 8h1v1H3z"/></svg>`,
    lava: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23bf360c" d="M0 0h16v16H0z"/><path fill="%23e64a19" d="M0 3h16v6H0z"/><path fill="%23ff7043" d="M0 9h16v4H0z"/><path fill="%23ffca28" d="M2 5h4v1H2zm8 4h4v1h-4zM3 11h3v1H3z"/><path fill="%23fff176" d="M9 2h3v1H9z"/></svg>`,
    salamander: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23bf360c" d="M2 8h11v3H2z"/><path fill="%23e64a19" d="M3 7h8v1H3z"/><path fill="%23ff7043" d="M10 6h4v3h-4z"/><path fill="%23bf360c" d="M13 5h1v1h-1z"/><path fill="%23ffeb3b" d="M12 7h1v1h-1z"/><path fill="%23ffca28" d="M1 6h2v2H1z"/><path fill="%2333691e" d="M3 11h1v2H3zm4 0h1v2H7zm4 0h1v2h-1z"/><path fill="%23ff8a65" d="M4 8h1v1H4zm4 0h1v1H8z"/></svg>`,
    imp: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23b71c1c" d="M4 3h2v2H4zm6 0h2v2h-2z"/><path fill="%23c62828" d="M5 4h6v4H5z"/><path fill="%23ffeb3b" d="M6 5h1v1H6zm3 0h1v1H9z"/><path fill="%23000000" d="M7 6h2v1H7z"/><path fill="%23c62828" d="M5 8h6v3H5z"/><path fill="%238e0000" d="M6 9h4v2H6z"/><path fill="%23c62828" d="M5 11h2v2H5zm4 0h2v2H9z"/><path fill="%23b71c1c" d="M11 8h2v1h-2zm2 1h1v3h-1z"/></svg>`,
    magma_knight: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23263238" d="M4 2h8v5H4z"/><path fill="%23455a64" d="M5 3h6v3H5z"/><path fill="%23ff5722" d="M6 4h4v1H6z"/><path fill="%23212121" d="M3 7h10v6H3z"/><path fill="%23ff7043" d="M6 8h4v4H6z"/><path fill="%23bf360c" d="M7 9h2v2H7z"/><path fill="%23455a64" d="M2 7h1v5H2zm11 0h1v5h-1z"/><path fill="%23263238" d="M4 13h3v1H4zm5 0h3v1H9z"/></svg>`,
    flame_lord: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23ffca28" d="M6 0h4v3H6z"/><path fill="%23ff9800" d="M4 2h2v3H4zm8 0h2v3h-2z"/><path fill="%23e64a19" d="M4 4h8v7H4z"/><path fill="%23ff7043" d="M5 5h6v5H5z"/><path fill="%23fff176" d="M6 6h1v1H6zm3 0h1v1H9z"/><path fill="%23bf360c" d="M7 7h2v2H7z"/><path fill="%23ff9800" d="M3 5h1v4H3zm9 0h1v4h-1z"/><path fill="%23e64a19" d="M5 11h2v4H5zm4 0h2v4H9z"/><path fill="%23ffca28" d="M6 14h1v2H6zm3 0h1v2H9z"/></svg>`,
    smith: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%233e2723" d="M5 1h6v1H5zM5 2h1v2H5z"/><path fill="%23d7a072" d="M6 2h4v3H6z"/><path fill="%23000000" d="M7 3h1v1H7zm2 0h1v1H9z"/><path fill="%234e342e" d="M5 4h1v2H5zm5 1h1v1h-1zM6 5h4v2H6z"/><path fill="%23455a64" d="M4 7h8v2H4z"/><path fill="%23d7a072" d="M3 7h1v3H3zm9-3h1v3h-1z"/><path fill="%23795548" d="M5 8h6v5H5z"/><path fill="%23a1887f" d="M6 8h4v1H6zM7 10h2v2H7z"/><path fill="%23ff7043" d="M6 9h1v1H6zm3 0h1v1H9z"/><path fill="%236d4c41" d="M13 3h1v4h-1z"/><path fill="%239e9e9e" d="M12 1h3v2h-3z"/><path fill="%23616161" d="M12 2h3v1h-3z"/><path fill="%233e2723" d="M5 13h2v1H5zm4 0h2v1H9z"/><path fill="%23212121" d="M5 14h2v1H5zm4 0h2v1H9z"/></svg>`,
    armor_runic: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23283593" d="M5 7h6v3H5z"/><path fill="%233949ab" d="M5 7h6v1H5z"/><path fill="%23ffca28" d="M7 7h1v3H7z"/><path fill="%2300e5ff" d="M6 8h1v1H6zm3 0h1v1H9z"/></svg>`,
    weapon_runic: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23b388ff" d="M12 2h1v8h-1z"/><path fill="%23ede7f6" d="M12 2h1v3h-1z"/><path fill="%2300e5ff" d="M12 6h1v1h-1z"/><path fill="%23ffca28" d="M11 9h3v1h-3z"/><path fill="%235d4037" d="M12 10h1v2h-1z"/></svg>`,

    // --- Ícones de item (Fase 11) ---
    icon_large_potion: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="6" y="1" width="4" height="2" fill="%235d4037"/><rect x="5" y="3" width="6" height="2" fill="%23b0bec5"/><rect x="3" y="5" width="10" height="10" fill="%23cfd8dc"/><rect x="4" y="6" width="8" height="8" fill="%23c62828"/><rect x="5" y="7" width="2" height="2" fill="%23ffffff"/></svg>`,
    icon_elixir: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="6" y="1" width="4" height="2" fill="%23ffca28"/><rect x="6" y="3" width="4" height="2" fill="%23b0bec5"/><rect x="4" y="5" width="8" height="9" fill="%23e1bee7"/><rect x="5" y="6" width="6" height="7" fill="%238e24aa"/><rect x="6" y="7" width="1" height="1" fill="%23ffffff"/><rect x="8" y="10" width="1" height="1" fill="%23ce93d8"/></svg>`,
    icon_runic_sword: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="7" y="1" width="2" height="9" fill="%23b388ff"/><rect x="7" y="1" width="1" height="3" fill="%23ede7f6"/><rect x="7" y="5" width="2" height="1" fill="%2300e5ff"/><rect x="4" y="10" width="8" height="2" fill="%23ffca28"/><rect x="7" y="12" width="2" height="3" fill="%235d4037"/><rect x="6" y="15" width="4" height="1" fill="%23311b92"/></svg>`,
    icon_runic_armor: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="5" y="4" width="6" height="1" fill="%233949ab"/><rect x="5" y="5" width="6" height="7" fill="%23283593"/><rect x="5" y="12" width="6" height="1" fill="%231a237e"/><rect x="7" y="5" width="2" height="7" fill="%23ffca28"/><rect x="6" y="7" width="1" height="1" fill="%2300e5ff"/></svg>`,
    icon_flame_ring: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="6" y="2" width="4" height="4" fill="%23ff5722"/><rect x="7" y="3" width="1" height="1" fill="%23fff176"/><rect x="5" y="8" width="6" height="2" fill="%23ffd54f"/><rect x="5" y="12" width="6" height="2" fill="%23ffd54f"/><rect x="5" y="8" width="2" height="6" fill="%23ffd54f"/><rect x="9" y="8" width="2" height="6" fill="%23ffd54f"/></svg>`,
    icon_obsidian_band: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="5" y="7" width="6" height="6" fill="%23212121"/><rect x="6" y="8" width="4" height="4" fill="%23455a64"/><rect x="7" y="9" width="2" height="2" fill="%23ff7043"/><rect x="5" y="6" width="6" height="1" fill="%23607d8b"/></svg>`,
    icon_ember_core: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="6" y="3" width="4" height="4" fill="%23bf360c"/><rect x="5" y="6" width="6" height="5" fill="%23e64a19"/><rect x="6" y="7" width="4" height="3" fill="%23ff7043"/><rect x="7" y="8" width="2" height="1" fill="%23ffeb3b"/><rect x="7" y="11" width="2" height="2" fill="%23ffca28"/></svg>`,
    icon_ember_amulet: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="7" y="1" width="2" height="2" fill="%23b0bec5"/><rect x="7" y="3" width="2" height="3" fill="%235d4037"/><rect x="5" y="6" width="6" height="7" fill="%23bf360c"/><rect x="6" y="7" width="4" height="5" fill="%23ff7043"/><rect x="7" y="8" width="1" height="1" fill="%23fff176"/><rect x="9" y="10" width="1" height="1" fill="%23ffca28"/></svg>`,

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
    icon_harpy_feather: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="10" y="2" width="3" height="3" fill="%23a1887f"/><rect x="8" y="4" width="4" height="4" fill="%238d6e63"/><rect x="6" y="7" width="4" height="4" fill="%23a1887f"/><rect x="4" y="10" width="3" height="3" fill="%23bcaaa4"/><rect x="3" y="12" width="2" height="2" fill="%235d4037"/><rect x="10" y="5" width="1" height="1" fill="%23d7ccc8"/></svg>`,
    icon_frost_charm: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="7" y="1" width="2" height="2" fill="%23b0bec5"/><rect x="7" y="3" width="2" height="3" fill="%236d4c41"/><rect x="5" y="6" width="6" height="7" fill="%230277bd"/><rect x="6" y="7" width="4" height="5" fill="%234fc3f7"/><rect x="7" y="8" width="1" height="1" fill="%23e1f5fe"/><rect x="9" y="10" width="1" height="1" fill="%23b3e5fc"/></svg>`,

    // --- Ato 2, Fase 12: Cidadela do Crepúsculo ---
    // Tiles próprios: 't' = piso do crepúsculo (andável), 'T' = parede da cidadela.
    dusk_floor: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%231a1033" d="M0 0h16v16H0z"/><path fill="%23241547" d="M0 0h8v8H0zM8 8h8v8H8z"/><path fill="%23332060" d="M2 2h2v2H2zm9 9h2v2h-2z"/><path fill="%23b39ddb" d="M12 3h1v1h-1zM4 12h1v1H4z"/></svg>`,
    dusk_wall: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23070312" d="M0 0h16v16H0z"/><path fill="%23150a2e" d="M1 1h6v6H1zm8 0h6v6H9zm-8 8h6v6H1zm8 0h6v6H9z"/><path fill="%232c1a54" d="M1 1h6v1H1zm8 0h6v1H9z"/><path fill="%237e57c2" d="M7 4h2v1H7zm-4 8h1v1H3z"/></svg>`,
    shade: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23161629" d="M5 2h6v10H5z"/><path fill="%23262645" d="M4 4h8v7H4z"/><path fill="%23343464" d="M6 3h4v2H6z"/><path fill="%23e1bee7" d="M6 5h1v2H6zm3 0h1v2H9z"/><path fill="%23161629" d="M4 12h1v2H4zm3 0h1v3H7zm3 0h1v2h-1z"/></svg>`,
    void_mage: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%232a1650" d="M5 2h6v3H5z"/><path fill="%23000000" d="M6 4h4v2H6z"/><path fill="%23b388ff" d="M6 4h1v1H6zm3 0h1v1H9z"/><path fill="%23372070" d="M4 6h8v7H4z"/><path fill="%234a2b8f" d="M5 7h6v4H5z"/><path fill="%23b388ff" d="M7 8h2v2H7z"/><path fill="%232a1650" d="M5 13h2v1H5zm4 0h2v1H9z"/><path fill="%23b388ff" d="M3 7h1v2H3zm9 0h1v2h-1z"/></svg>`,
    dusk_knight: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23120a2a" d="M4 2h8v5H4z"/><path fill="%23241547" d="M5 3h6v3H5z"/><path fill="%23b388ff" d="M6 4h4v1H6z"/><path fill="%23120a2a" d="M3 7h10v6H3z"/><path fill="%23372070" d="M6 8h4v4H6z"/><path fill="%237e57c2" d="M7 9h2v2H7z"/><path fill="%23241547" d="M2 7h1v5H2zm11 0h1v5h-1z"/><path fill="%23120a2a" d="M4 13h3v1H4zm5 0h3v1H9z"/></svg>`,
    twilight_king: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23ffca28" d="M5 1h1v2H5zm2 0h2v2H7zm3 0h1v2h-1z"/><path fill="%23241547" d="M5 3h6v3H5z"/><path fill="%23ce93d8" d="M6 4h1v1H6zm3 0h1v1H9z"/><path fill="%231a1033" d="M4 6h8v7H4z"/><path fill="%23372070" d="M5 7h6v5H5z"/><path fill="%23ffca28" d="M7 8h2v3H7z"/><path fill="%231a1033" d="M5 13h2v2H5zm4 0h2v2H9z"/><path fill="%237e57c2" d="M3 6h1v4H3zm9 0h1v4h-1z"/></svg>`,
    twilight_avatar: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23e1bee7" d="M6 0h4v2H6z"/><path fill="%23b388ff" d="M4 1h2v3H4zm8 0h2v3h-2z"/><path fill="%23372070" d="M4 3h8v8H4z"/><path fill="%234a2b8f" d="M5 4h6v6H5z"/><path fill="%23ffffff" d="M6 5h1v2H6zm3 0h1v2H9z"/><path fill="%23ce93d8" d="M7 8h2v2H7z"/><path fill="%23b388ff" d="M2 5h2v3H2zm10 0h2v3h-2z"/><path fill="%23372070" d="M5 11h2v4H5zm4 0h2v4H9z"/><path fill="%23e1bee7" d="M6 14h1v2H6zm3 0h1v2H9z"/></svg>`,
    warden: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="%23d1c4e9" d="M5 2h6v3H5z"/><path fill="%23ede7f6" d="M6 3h4v3H6z"/><path fill="%23311b92" d="M6 4h1v1H6zm3 0h1v1H9z"/><path fill="%23b39ddb" d="M4 6h8v6H4z"/><path fill="%23d1c4e9" d="M5 7h6v4H5z"/><path fill="%239575cd" d="M7 8h2v2H7z"/><path fill="%23b39ddb" d="M5 12h1v2H5zm2 0h1v2H7zm2 0h1v2H9z"/></svg>`,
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
    'guard_gauntlet': { name: "Manopla de Guarda", description: "Acessório. Defesa +8, mas Ataque -3.", type: "accessory", effect: { defense: 8, damage: -3 }, price: 400, sellPrice: 100, icon: 'icon_guard_gauntlet' },
    'harpy_feather': { name: "Pena de Harpia", description: "Uma pena firme e leve, ainda fria do vento dos Picos.", type: "material", price: 1, sellPrice: 5, icon: 'icon_harpy_feather' },
    'frost_charm': { name: "Talismã Gélido", description: "Acessório. Poder Mágico +6, mas HP máximo -15.", type: "accessory", effect: { magicPower: 6, maxHp: -15 }, price: 500, sellPrice: 125, icon: 'icon_frost_charm' },
    // --- Ato 2, Fase 11: Fortaleza Incandescente (tier 2) ---
    'large_potion': { name: "Poção Grande", description: "Restaura 70 HP.", type: "consumable", effect: { hp: 70 }, price: 60, sellPrice: 15, icon: 'icon_large_potion' },
    'elixir': { name: "Elixir", description: "Restaura 60 HP e 40 MP.", type: "consumable", effect: { hp: 60, mp: 40 }, price: 120, sellPrice: 30, icon: 'icon_elixir' },
    'runic_sword': { name: "Lâmina Rúnica", description: "Ataque +35. Runas ardem ao longo do fio.", type: "weapon", effect: { damage: 35 }, price: 2000, sellPrice: 500, icon: 'icon_runic_sword' },
    'runic_armor': { name: "Armadura Rúnica", description: "Defesa +26. Forjada em obsidiana e magia.", type: "armor", effect: { defense: 26 }, price: 1600, sellPrice: 400, icon: 'icon_runic_armor' },
    'flame_ring': { name: "Anel Flamejante", description: "Acessório. Ataque +12, mas Defesa -5.", type: "accessory", effect: { damage: 12, defense: -5 }, price: 700, sellPrice: 175, icon: 'icon_flame_ring' },
    'obsidian_band': { name: "Bracadeira de Obsidiana", description: "Acessório. Defesa +14, mas Ataque -4.", type: "accessory", effect: { defense: 14, damage: -4 }, price: 700, sellPrice: 175, icon: 'icon_obsidian_band' },
    'ember_core': { name: "Brasa Eterna", description: "Um núcleo de fogo que nunca esfria. As salamandras o abrigam no peito.", type: "material", price: 1, sellPrice: 8, icon: 'icon_ember_core' },
    'ember_amulet': { name: "Amuleto de Brasa", description: "Acessório. Poder Mágico +10, mas HP máximo -20.", type: "accessory", effect: { magicPower: 10, maxHp: -20 }, price: 800, sellPrice: 200, icon: 'icon_ember_amulet' }
};

// element: usado pelo sistema de fraquezas. Magia com elemento causa
// dano extra contra inimigos com a fraqueza correspondente.
const spells = {
    'fireball': { name: "Bola de Fogo", cost: 10, damage: 25, type: 'damage', element: 'fire', status: { type: 'burn', turns: 2, damage: 6 } },
    'ice': { name: "Lança de Gelo", cost: 12, damage: 28, type: 'damage', element: 'ice', status: { type: 'freeze', turns: 1, chance: 0.25 } },
    'bolt': { name: "Raio", cost: 14, damage: 32, type: 'damage', element: 'lightning', status: { type: 'stun', turns: 1, chance: 0.35 } },
    'heal': { name: "Curar", cost: 8, heal: 40, type: 'heal' },
    'empower': { name: "Fortalecer", cost: 12, type: 'buff', buff: { type: 'attack', amount: 8, turns: 3 } },
    // Sem elemento: dano bruto confiável (nenhum inimigo é fraco nem resistirá a ele).
    // aoe (Fase 17): magias de ÁREA atingem o lacaio invocado E o chefe (furam a interceptação).
    'quake': { name: "Terremoto", cost: 20, damage: 45, type: 'damage', aoe: true },
    // Magia suprema (nível 8, Fase 12): sem elemento — dano bruto máximo, confiável
    // contra qualquer fraqueza/resistência (incl. as duas fases do chefe final).
    'starfall': { name: "Chuva de Estrelas", cost: 35, damage: 70, type: 'damage', aoe: true },

    // --- Fase 16: árvores da Aventureira ---
    // Amazona (base): golpe de fogo que também IMBUI a arma (mecânica nova: os próximos
    // 3 ataques físicos ganham o elemento) — garante acesso a fogo nas duas árvores dela.
    'flameblade': { name: "Espada Flamejante", cost: 10, damage: 22, type: 'damage', element: 'fire', imbue: { element: 'fire', hits: 3 } },
    'herbs': { name: "Ervas Medicinais", cost: 8, heal: 40, type: 'heal' },
    // Buff da Caçadora (escolha do nv3) — contraparte do Fortalecer do Guerreiro.
    'instinct': { name: "Instinto Selvagem", cost: 12, type: 'buff', buff: { type: 'attack', amount: 8, turns: 3 } },
    // nv2 (pré-classe, comum às duas árvores): gelo, como o herói aprende no nv2.
    'moonarc': { name: "Arco Lunar", cost: 12, damage: 28, type: 'damage', element: 'ice', status: { type: 'freeze', turns: 1, chance: 0.25 } },
    // Caçadora: raio no nv4 (fogo ela já tem pela Espada Flamejante — Fase 17), roubo
    // de vida no nv6 (lifesteal) e chuva de área sem elemento no nv8.
    'stormarrow': { name: "Flecha-Trovão", cost: 14, damage: 30, type: 'damage', element: 'lightning', status: { type: 'stun', turns: 1, chance: 0.3 } },
    'predator': { name: "Instinto Predador", cost: 20, damage: 40, type: 'damage', lifesteal: 0.5 },
    'arrowstorm': { name: "Chuva de Flechas", cost: 35, damage: 70, type: 'damage', aoe: true },
    // Bruxa: maldição que enfraquece (debuff, mecânica nova) no nv4, raio no nv6, tempestade sem elemento no nv8.
    'hex': { name: "Maldição", cost: 14, damage: 24, type: 'damage', debuff: { amount: 8, turns: 3 } },
    'moonstorm': { name: "Tempestade Lunar", cost: 20, damage: 40, type: 'damage', element: 'lightning', status: { type: 'stun', turns: 1, chance: 0.25 } },
    'astralstorm': { name: "Tempestade Astral", cost: 35, damage: 70, type: 'damage', aoe: true }
};

// Magias aprendidas automaticamente ao atingir cada nível (Fase 16: por protagonista).
// A Aventureira usa a linha da própria classe; antes da escolha do nv3, a linha
// 'heroine' cobre o nv2 (igual nas duas árvores). spellUnlockTable() (player.js) resolve.
const spellUnlocks = {
    hero:    { 2: 'ice', 4: 'bolt', 6: 'quake', 8: 'starfall' },
    heroine: { 2: 'moonarc' },
    hunter:  { 2: 'moonarc', 4: 'stormarrow', 6: 'predator', 8: 'arrowstorm' },
    witch:   { 2: 'moonarc', 4: 'hex', 6: 'moonstorm', 8: 'astralstorm' }
};

// Árvore de habilidades: ao atingir esses níveis, o jogador escolhe um ramo.
const skillChoices = {
    // Nível 3: escolha de CLASSE — muda o visual do herói (elmo/chapéu, camada head_*).
    // Níveis 5/7/9: escolha de SUBCLASSE — as opções dependem da classe (byClass).
    // Efeitos são dados: atk/def/hp/magic/mp/spell, aplicados por applySkillChoice.
    3: { title: "Caminho do Destino — Nível 3", byHero: {
        hero: [
            { branch: 'warrior', name: "Guerreiro", desc: "Veste o elmo de aço. Aprende Fortalecer (buff de ataque) e Ataque base +2.", effects: { spell: 'empower', atk: 2 } },
            { branch: 'mage', name: "Mago", desc: "Veste o chapéu de mago. Poder mágico +6 e MP máximo +15.", effects: { magic: 6, mp: 15 } }
        ],
        heroine: [
            { branch: 'hunter', name: "Caçadora", desc: "Veste o capuz da mata. Aprende Instinto Selvagem (buff de ataque) e Ataque base +2.", effects: { spell: 'instinct', atk: 2 } },
            { branch: 'witch', name: "Bruxa", desc: "Veste o chapéu de bruxa. Poder mágico +6 e MP máximo +15.", effects: { magic: 6, mp: 15 } }
        ]
    }},
    5: { title: "Especialização — Nível 5", byClass: {
        warrior: [
            { branch: 'berserker', name: "Berserker", desc: "Fúria bruta: Ataque base +5 e HP máximo +10.", effects: { atk: 5, hp: 10 } },
            { branch: 'guardian', name: "Guardião", desc: "Baluarte de aço: Defesa base +4 e HP máximo +25.", effects: { def: 4, hp: 25 } }
        ],
        mage: [
            { branch: 'elementalist', name: "Elementalista", desc: "Domínio dos elementos: Poder mágico +9.", effects: { magic: 9 } },
            { branch: 'arcanist', name: "Arcano", desc: "Reservas profundas: MP máximo +30 e poder mágico +4.", effects: { magic: 4, mp: 30 } }
        ],
        hunter: [
            { branch: 'falconer', name: "Falcoeira", desc: "Olho de falcão: Ataque base +5 e HP máximo +10.", effects: { atk: 5, hp: 10 } },
            { branch: 'sentinel', name: "Sentinela", desc: "Guarda da mata: Defesa base +4 e HP máximo +25.", effects: { def: 4, hp: 25 } }
        ],
        witch: [
            { branch: 'sorceress', name: "Feiticeira", desc: "Chama interior: Poder mágico +9.", effects: { magic: 9 } },
            { branch: 'enchantress', name: "Encantadora", desc: "Teias de mana: MP máximo +30 e poder mágico +4.", effects: { magic: 4, mp: 30 } }
        ]
    }},
    7: { title: "Especialização — Nível 7", byClass: {
        warrior: [
            { branch: 'berserker', name: "Berserker", desc: "Sede de batalha: Ataque base +6.", effects: { atk: 6 } },
            { branch: 'guardian', name: "Guardião", desc: "Muralha viva: Defesa base +4 e HP máximo +15.", effects: { def: 4, hp: 15 } }
        ],
        mage: [
            { branch: 'elementalist', name: "Elementalista", desc: "Tempestade interior: Poder mágico +11.", effects: { magic: 11 } },
            { branch: 'arcanist', name: "Arcano", desc: "Poço de mana: MP máximo +25 e poder mágico +6.", effects: { magic: 6, mp: 25 } }
        ],
        hunter: [
            { branch: 'falconer', name: "Falcoeira", desc: "Tiro certeiro: Ataque base +6.", effects: { atk: 6 } },
            { branch: 'sentinel', name: "Sentinela", desc: "Vigília constante: Defesa base +4 e HP máximo +15.", effects: { def: 4, hp: 15 } }
        ],
        witch: [
            { branch: 'sorceress', name: "Feiticeira", desc: "Fogo-fátuo: Poder mágico +11.", effects: { magic: 11 } },
            { branch: 'enchantress', name: "Encantadora", desc: "Poço encantado: MP máximo +25 e poder mágico +6.", effects: { magic: 6, mp: 25 } }
        ]
    }},
    9: { title: "Especialização — Nível 9", byClass: {
        warrior: [
            { branch: 'berserker', name: "Berserker", desc: "Avatar da fúria: Ataque base +7 e HP máximo +15.", effects: { atk: 7, hp: 15 } },
            { branch: 'guardian', name: "Guardião", desc: "Inabalável: Defesa base +5 e HP máximo +30.", effects: { def: 5, hp: 30 } }
        ],
        mage: [
            { branch: 'elementalist', name: "Elementalista", desc: "Arquimago dos elementos: Poder mágico +13.", effects: { magic: 13 } },
            { branch: 'arcanist', name: "Arcano", desc: "Oceano arcano: MP máximo +35 e poder mágico +7.", effects: { magic: 7, mp: 35 } }
        ],
        hunter: [
            { branch: 'falconer', name: "Falcoeira", desc: "Predadora suprema: Ataque base +7 e HP máximo +15.", effects: { atk: 7, hp: 15 } },
            { branch: 'sentinel', name: "Sentinela", desc: "Muralha da mata: Defesa base +5 e HP máximo +30.", effects: { def: 5, hp: 30 } }
        ],
        witch: [
            { branch: 'sorceress', name: "Feiticeira", desc: "Grande Bruxa dos elementos: Poder mágico +13.", effects: { magic: 13 } },
            { branch: 'enchantress', name: "Encantadora", desc: "Oceano de encantos: MP máximo +35 e poder mágico +7.", effects: { magic: 7, mp: 35 } }
        ]
    }}
};

// Metadados das missões, usados pelo Diário (tecla Q) e pelo sistema genérico
// de conclusão (completeQuest em player.js). Campos data-driven:
//   type: 'kill' (derrotar um tipo de inimigo) | 'clearMap' (limpar um mapa) | 'fetch' (entregar itens a um NPC)
//   target/map/item+amount: condição conforme o type
//   reward: { gold, items } aplicado automaticamente ao concluir
//   notice: notificação exibida ao concluir (fetch usa as falas do NPC no lugar)
const questData = {
    defeatGolem: { name: "O Guardião do Templo", desc: "Derrote o Golem de Pedra que guarda o antigo templo a leste.",
        type: 'kill', target: 'golem',
        reward: { gold: 120, items: ['small_potion', 'small_potion'] },
        notice: "Missão concluída! +120 Ouro e poções!" },
    clearRuins: { name: "Tesouro das Ruínas", desc: "Limpe as Ruínas Antigas, a noroeste da floresta, derrotando seus guardiões.",
        type: 'clearMap', map: 'ruins',
        reward: { gold: 180, items: ['small_potion', 'small_potion', 'mana_potion'] },
        notice: "Ruínas pacificadas! +180 Ouro e um suprimento de poções!" },
    clearSwamp: { name: "O Pântano Sombrio", desc: "Drene o perigo do Pântano (acessível pela Caverna de Cristal) derrotando suas criaturas.",
        type: 'clearMap', map: 'swamp',
        reward: { gold: 220, items: ['vitality_amulet'] },
        notice: "Pântano drenado! +220 Ouro e o Amuleto de Vitalidade!" },
    bringShards: { name: "Os Fragmentos do Pedreiro", desc: "Traga 3 Fragmentos de Pedra ao Pedreiro da floresta. Golens de pedra os deixam cair.",
        type: 'fetch', item: 'rock_shard', amount: 3,
        reward: { gold: 150, items: ['small_potion', 'mana_potion', 'mana_potion'] } },
    clearCrypt: { name: "A Cripta Esquecida", desc: "Purifique a Cripta Esquecida (portal no fundo do Pântano), derrotando seus mortos-vivos.",
        type: 'clearMap', map: 'crypt',
        reward: { gold: 300, items: ['crystal_armor'] },
        notice: "Cripta purificada! +300 Ouro e a Armadura de Cristal!" },
    // --- Ato 2, Fase 10 ---
    clearPeaks: { name: "Os Picos Congelados", desc: "Derrote as criaturas dos Picos Congelados, além do portal despertado na Caverna.",
        type: 'clearMap', map: 'peaks',
        reward: { gold: 350, items: ['small_potion', 'mana_potion'] },
        notice: "Picos pacificados! +350 Ouro e suprimentos!" },
    bringFeathers: { name: "As Penas do Eremita", desc: "Traga 3 Penas de Harpia ao Eremita da Montanha, nos Picos Congelados.",
        type: 'fetch', item: 'harpy_feather', amount: 3,
        reward: { gold: 200, items: ['frost_charm'] } },
    // --- Ato 2, Fase 11 ---
    clearFortress: { name: "A Fortaleza Incandescente", desc: "Derrote as criaturas de fogo da Fortaleza, além do portal ardente nos Picos, e cale o Senhor das Chamas.",
        type: 'clearMap', map: 'fortress',
        reward: { gold: 500, items: ['runic_armor'] },
        notice: "Fortaleza silenciada! +500 Ouro e a Armadura Rúnica!" },
    bringEmbers: { name: "As Brasas do Ferreiro", desc: "Traga 3 Brasas Eternas ao Ferreiro da Fortaleza. As salamandras as guardam no peito.",
        type: 'fetch', item: 'ember_core', amount: 3,
        reward: { gold: 300, items: ['ember_amulet'] } },
    // --- Ato 2, Fase 12 ---
    clearCitadel: { name: "A Cidadela do Crepúsculo", desc: "Varra a escuridão da Cidadela do Crepúsculo, além do portal selado na Fortaleza, e derrote o Rei do Crepúsculo.",
        type: 'clearMap', map: 'citadel',
        reward: { gold: 700, items: ['elixir', 'elixir'] },
        notice: "A Cidadela respira de novo! +700 Ouro e elixires!" }
};

// Conquistas: desbloqueadas por marcos do jogo, listadas no Diário (Q).
const achievementsData = {
    firstBlood: { name: "Primeiro Sangue", desc: "Vença seu primeiro combate." },
    level5: { name: "Velha Guarda", desc: "Alcance o nível 5." },
    explorer: { name: "Botas de Sete Léguas", desc: "Visite todas as nove regiões." },
    allSide: { name: "Faz-tudo", desc: "Conclua todas as missões secundárias." },
    rich: { name: "Pequeno Tesouro", desc: "Acumule 1000 de ouro." },
    crystalSword: { name: "Lenda do Reino", desc: "Recupere a Espada de Cristal." },
    act2: { name: "Além do Portal", desc: "Atravesse o portal despertado e pise nos Picos Congelados." },
    fortress: { name: "Coração de Fogo", desc: "Adentre a Fortaleza Incandescente pelo portal ardente dos Picos." },
    // --- Fase 12 ---
    citadel: { name: "Crepúsculo Eterno", desc: "Adentre a Cidadela do Crepúsculo, onde o dia nunca nasce." },
    dawn: { name: "Aurora", desc: "Derrote o Rei do Crepúsculo e devolva o amanhecer ao reino." },
    flawless: { name: "Invencível", desc: "Complete a jornada sem jamais cair em batalha." },
    completionist: { name: "Cem por Cento", desc: "Vença o chefe final com todas as missões secundárias concluídas e as nove regiões visitadas." }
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
        // Chefe de MEIO de jogo desde a Fase 10: vencê-lo encerra o Ato 1 (cena
        // endsAct) e desperta o portal Q para os Picos. triggersEnding ficará
        // com o chefe final da Cidadela (Fase 12).
        bossDrop: 'crystal_sword', endsAct: 1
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
    },
    // --- Ato 2, Fase 10: Picos Congelados (curva Fase 17: HP 130–175, dano 24–28 —
    // recalibrada por simulação: o jogador chega aqui nv~8 com armadura 18) ---
    white_wolf: {
        name: 'Lobo Branco',
        hp: 130, maxHp: 130, damage: 24, defense: 5,
        xpReward: 85, goldReward: 24, itemDrop: 'small_potion',
        speed: 2.6, aggroRadius: TILE_SIZE * 5,
        weakness: 'fire'
    },
    harpy: {
        name: 'Harpia',
        hp: 145, maxHp: 145, damage: 25, defense: 6,
        xpReward: 95, goldReward: 28, itemDrop: 'harpy_feather',
        speed: 2.2, aggroRadius: TILE_SIZE * 5,
        weakness: 'lightning',
        flies: true // sobrevoa os paredões de gelo
    },
    ice_elemental: {
        name: 'Elemental de Gelo',
        hp: 175, maxHp: 175, damage: 28, defense: 9,
        xpReward: 120, goldReward: 35, itemDrop: 'mana_potion',
        speed: 1.1, aggroRadius: TILE_SIZE * 4,
        weakness: 'fire',
        // Congelado: o jogador perde o próximo turno (chance baixa).
        inflicts: { type: 'freeze', turns: 1, chance: 0.3 }
    },
    // --- Ato 2, Fase 11: Fortaleza Incandescente (curva Fase 17: HP 165–230, dano 29–32) ---
    // resist: elemento ao qual o inimigo é RESISTENTE (−50% de dano mágico) — contraparte de weakness.
    salamander: {
        name: 'Salamandra',
        hp: 185, maxHp: 185, damage: 30, defense: 7,
        xpReward: 110, goldReward: 30, itemDrop: 'ember_core',
        speed: 1.8, aggroRadius: TILE_SIZE * 4,
        weakness: 'ice', resist: 'fire',
        // Queimadura: agora também pode ser infligida ao jogador (tick genérico de DoT).
        inflicts: { type: 'burn', turns: 2, damage: 10, chance: 0.5 }
    },
    imp: {
        name: 'Diabrete',
        hp: 165, maxHp: 165, damage: 29, defense: 5,
        xpReward: 100, goldReward: 26, itemDrop: 'small_potion',
        speed: 2.7, aggroRadius: TILE_SIZE * 5,
        weakness: 'lightning',
        // Rouba ouro ao acertar; o ouro roubado é devolvido ao derrotá-lo.
        stealsGold: 25
    },
    magma_knight: {
        name: 'Cavaleiro de Magma',
        hp: 230, maxHp: 230, damage: 32, defense: 12,
        xpReward: 140, goldReward: 40, itemDrop: 'mana_potion',
        speed: 1.0, aggroRadius: TILE_SIZE * 4,
        weakness: 'ice', resist: 'fire', canDefend: true
    },
    flame_lord: {
        name: 'Senhor das Chamas',
        hp: 380, maxHp: 380, damage: 34, defense: 15,
        xpReward: 500, goldReward: 350, itemDrop: null,
        speed: 0.8, aggroRadius: TILE_SIZE * 4,
        isBoss: true, weakness: 'ice', resist: 'fire',
        canCharge: true, canHeal: true,
        // Mini-chefe do Ato 2: dropa a Lâmina Rúnica. SEM triggersEnding nem endsAct
        // (o chefe final verdadeiro é o Rei do Crepúsculo, na Cidadela — Fase 12).
        bossDrop: 'runic_sword'
    },
    // --- Ato 2, Fase 12: Cidadela do Crepúsculo (curva final Fase 17: HP 210–280,
    // dano 36–40 — a armadura rúnica é 26; abaixo disso o golpe virava 1–2 de dano) ---
    shade: {
        name: 'Sombra Errante',
        hp: 210, maxHp: 210, damage: 36, defense: 8,
        xpReward: 130, goldReward: 32, itemDrop: 'mana_potion',
        speed: 2.4, aggroRadius: TILE_SIZE * 5,
        weakness: 'fire', resist: 'ice',
        flies: true // atravessa as paredes do labirinto — o fog of war esconde de onde ela vem
    },
    void_mage: {
        name: 'Mago do Vazio',
        hp: 220, maxHp: 220, damage: 37, defense: 9,
        xpReward: 150, goldReward: 38, itemDrop: 'mana_potion',
        speed: 1.5, aggroRadius: TILE_SIZE * 4,
        weakness: 'ice', resist: 'lightning', canHeal: true,
        // O toque do vazio paralisa como o gelo dos elementais (mesmo status 'freeze').
        inflicts: { type: 'freeze', turns: 1, chance: 0.25 }
    },
    dusk_knight: {
        name: 'Cavaleiro do Crepúsculo',
        hp: 280, maxHp: 280, damage: 40, defense: 14,
        xpReward: 180, goldReward: 45, itemDrop: 'large_potion',
        speed: 1.0, aggroRadius: TILE_SIZE * 4,
        weakness: 'lightning', resist: 'fire', canDefend: true
    },
    twilight_king: {
        name: 'Rei do Crepúsculo',
        hp: 420, maxHp: 420, damage: 40, defense: 16,
        xpReward: 0, goldReward: 0, itemDrop: null,
        speed: 0.8, aggroRadius: TILE_SIZE * 4,
        isBoss: true, weakness: 'lightning', resist: 'ice', canDefend: true,
        // Chefe final em 2 fases: ao zerar o HP desta forma FÍSICA, o combate NÃO
        // termina — nextPhase troca para a forma mágica (transformBoss em combat.js).
        // XP/ouro/fim de jogo ficam todos na 2ª fase.
        nextPhase: 'twilight_avatar'
    },
    twilight_avatar: {
        name: 'Avatar do Crepúsculo',
        hp: 400, maxHp: 400, damage: 38, defense: 12,
        xpReward: 800, goldReward: 600, itemDrop: null,
        speed: 0.8, aggroRadius: TILE_SIZE * 4,
        // 2ª fase (mágica): fraqueza INVERTIDA em relação ao rei (fogo, não raio),
        // carrega golpes e invoca um lacaio que intercepta os ataques do jogador.
        isBoss: true, weakness: 'fire', resist: 'lightning',
        canCharge: true, canSummon: true,
        triggersEnding: true // único inimigo do jogo com a flag — dispara a tela de FIM
    }
};

const gameMaps = {
    forest: {
        layout: [
            'AAAAAAAAAAAAAAAAAAAAAAAAA',
            'EGGGGAAGGGGWWWGGGGGGGGGGA',
            'AGGGGAGGGGWWWWWGGAAAGGGGA',
            'AGGGGGGGGGWWWWWGGAAAGGGGA',
            'AGGAAAGGGGGWWWGGGGGGGGGGA',
            'AGGAAAGGGGGGGGGGGGGGAAGGA',
            'AGGGGGGGAAGGGGGAAGGGAAGGA',
            'AGGGGGGGAAGGGGGAAGGGGGGGA',
            'AAAGGWWGGGGGGGGGGGGGAAAAA',
            'AGGGGWWGGGAAGGGGGGGGGGGGA',
            'AGGGGGGGGGAAGGGGAAGGGGGGP',
            'AGGAAGGGGGGGGGGGAAGGGGGGA',
            'AGGAAGGGGGGGWWGGGGGGGAAGA',
            'AGGGGGGAAGGWWWWGGGGGGAAGA',
            'AGGGGGGAAGGGWWGGGGGGGGGGA',
            'AAAAAAAAAAAAAAAAAAAAAAAAA'
        ],
        npcs: [
            { x: TILE_SIZE * 10, y: TILE_SIZE * 5, type: 'npc', role: 'sage', dialogue: ["Olá, viajante!", "Um golem de pedra guarda o antigo templo a leste, pelo portal roxo.", "Dica: cada inimigo teme um elemento. O golem de pedra detesta o gelo.", "Há também Ruínas Antigas no canto NOROESTE, bem ao lado de onde você acordou — outro portal roxo. Guardam um tesouro, mas golens vigiam.", "Derrote o golem do templo e haverá recompensa: ouro e uma boa lâmina!"], dialogueIndex: 0 },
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
            { id: 'chest1', x: TILE_SIZE * 22, y: TILE_SIZE * 1, isOpen: false, gold: 60, item: 'leather_armor' },
            { id: 'forest_chest2', x: TILE_SIZE * 3, y: TILE_SIZE * 9, isOpen: false, gold: 80, item: 'small_potion' }
        ],
        exits: {
            'P': { map: 'temple', x: 2, y: 10 },
            'E': { map: 'ruins', x: 1, y: 8, notify: 'Você entra nas Ruínas Antigas...' }
        }
    },
    temple: {
        layout: [
            'XXXXXXXXXXXXXXXXXXXXXXXXX',
            'XFFFFFFFFFFFXFFFFFFFFFFFE',
            'XFXXFXXFXXFFXFFXXFXXFFFFX',
            'XFXXFXXFXXFFFFFXXFXXFFFFX',
            'XFFFFFFFFFFFXFFFFFFFFXXFX',
            'XFFFFFFFFFFFXFFFFFFFFXXFX',
            'XXXFXXXXFXXXXXXXFXXXXFFFX',
            'XFFFFFFFFFFFFFFFFFFFFFFFX',
            'XFXXFFXXFFXXFXXFFXXFFXXFX',
            'XFXXFFXXFFXXFXXFFXXFFXXFX',
            'PFFFFFFFFFFFFFFFFFFFFFFFX',
            'XFFXXFFXXFFXXFXXFFXXFFXFX',
            'XFFXXFFXXFFXXFXXFFXXFFXFX',
            'XXXFXXXFXXXFXXXFXXXFXXXFX',
            'XFFFFFFFFFFFFFFFFFFFFFFFX',
            'XXXXXXXXXXXXXXXXXXXXXXXXX'
        ],
        npcs: [
            { x: TILE_SIZE * 20, y: TILE_SIZE * 1, type: 'vendor', role: 'vendor', dialogue: ["Precisa de algo, viajante?"], dialogueIndex: 0 }
        ],
        enemies: [
            { id: 'golem1', x: TILE_SIZE * 16, y: TILE_SIZE * 10, type: 'golem', isAlive: true }
        ],
        chests: [
            { id: 'chest1', x: TILE_SIZE * 2, y: TILE_SIZE * 4, isOpen: false, gold: 120, item: 'small_potion' },
            { id: 'temple_chest2', x: TILE_SIZE * 23, y: TILE_SIZE * 14, isOpen: false, gold: 100, item: 'mana_potion' }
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
            'PccccccCCCccccCCCCccccccQ',
            'CCCCccCCCccccCCCCCCccCCcC',
            'CccccccccCCccccccCCccCCcC',
            'CcCCCCccCCCCCCccCCCcccccC',
            'CcccCCccccccCCccccCCCCccC',
            'CCccCCCCCCccCCCCccccCCccC',
            'CCccccccCCccccCCccCCCCccC',
            'CCCCCCccCCCCccCCccccccccC',
            'CccccCccccCCccCCCCCCccCCC',
            'CcCCcccCCcccccccccCCccccC',
            'CcCCCCcCCCCCCCCCcCCCCCCcC',
            'CccccCcccccccccCcccccCccC',
            'EccccccccCCCCccccCCcCCccC',
            'CCcccCCCccccccccccccccccC',
            'CCCCCCCCCCCCCCCCCCCCCCCCC'
        ],
        npcs: [],
        enemies: [
            { id: 'spider1', x: TILE_SIZE * 4, y: TILE_SIZE * 12, type: 'crystal_spider', isAlive: true },
            { id: 'spider2', x: TILE_SIZE * 20, y: TILE_SIZE * 10, type: 'crystal_spider', isAlive: true, elite: true },
            { id: 'spider3', x: TILE_SIZE * 12, y: TILE_SIZE * 3, type: 'crystal_spider', isAlive: true },
            { id: 'bat1', x: TILE_SIZE * 10, y: TILE_SIZE * 7, type: 'bat', isAlive: true },
            { id: 'bat2', x: TILE_SIZE * 16, y: TILE_SIZE * 5, type: 'bat', isAlive: true },
            { id: 'c_golem1', x: TILE_SIZE * 22, y: TILE_SIZE * 1, type: 'crystal_golem', isAlive: true }
        ],
        chests: [
            { id: 'cave_chest1', x: TILE_SIZE * 2, y: TILE_SIZE * 9, isOpen: false, gold: 150, item: 'mana_potion' },
            { id: 'cave_chest2', x: TILE_SIZE * 22, y: TILE_SIZE * 5, isOpen: false, gold: 120, item: 'small_potion' }
        ],
        exits: {
            'E': { map: 'temple', x: 22, y: 1 },
            'P': { map: 'swamp', x: 1, y: 1, notify: 'Você se embrenha no Pântano Sombrio...' },
            // Portal do Ato 2: adormecido até o herói portar a Espada de Cristal
            // (que dropa do Golem de Cristal, guardião desta mesma sala).
            'Q': { map: 'peaks', x: 1, y: 1, requires: 'crystal_sword',
                   requireMsg: 'Runas antigas cintilam no portal adormecido... Elas exigem o poder da Espada de Cristal.',
                   activateQuest: 'clearPeaks', achievement: 'act2',
                   notify: 'Um vento cortante te recebe: os Picos Congelados!' }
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
            'XFXXXXXXXFXXXXXXXFXXXXXFX',
            'XFFFFFFFFFFFFFXFFFFFFFFFX',
            'XFFXXFFXXFFXXFXFFXXFFXXFX',
            'XXXXXXXXXXXXXXXXXXXXXXXXX'
        ],
        npcs: [],
        enemies: [
            { id: 'r_golem1', x: TILE_SIZE * 12, y: TILE_SIZE * 1, type: 'golem', isAlive: true },
            { id: 'r_golem2', x: TILE_SIZE * 21, y: TILE_SIZE * 13, type: 'golem', isAlive: true, elite: true },
            { id: 'r_slime1', x: TILE_SIZE * 12, y: TILE_SIZE * 13, type: 'slime', isAlive: true },
            { id: 'r_cultist1', x: TILE_SIZE * 5, y: TILE_SIZE * 1, type: 'cultist', isAlive: true },
            { id: 'r_cultist2', x: TILE_SIZE * 18, y: TILE_SIZE * 13, type: 'cultist', isAlive: true }
        ],
        chests: [
            { id: 'ruins_chest1', x: TILE_SIZE * 22, y: TILE_SIZE * 1, isOpen: false, gold: 250, item: 'power_ring' },
            { id: 'ruins_chest2', x: TILE_SIZE * 6, y: TILE_SIZE * 14, isOpen: false, gold: 120, item: 'small_potion' }
        ],
        exits: {
            'P': { map: 'forest', x: 2, y: 3 }
        }
    },
    swamp: {
        layout: [
            'AAAAAAAAAAAAAAAAAAAAAAAAA',
            'PmmmmGGWWWmmmGGGWWWWGGGmA',
            'AmGWWGGmmmmGWWGGmmmmGGGmA',
            'AmmWWGmWWmmGWWmGWWWmmWWmA',
            'AGmmmmmWWmmmmmmGWWGmmWWmA',
            'AWWGmmmmmmGGmWmmmmmmmGmmA',
            'AmmGmWWWmmWWWWmGGWWGmmGmA',
            'AmWGmWWWmmmWWmmGmmmmWWGmA',
            'AmWGmmmmWWmmmmmmmGmmWWmmA',
            'AmmmGGmmWWmGGWWmmGGmmmGmA',
            'AWWmGGmmmmmGGWWmmmmmmGGmA',
            'AWWmmmGGWWmmmmmGGWWmmmmmA',
            'AGGmmmGGWWmGGmmGGWWmGGmmA',
            'AmGmmmmmmmmGGmmmmmmmGGmmA',
            'AmmmGGmWWmmmmmWWmmEmmmmmA',
            'AAAAAAAAAAAAAAAAAAAAAAAAA'
        ],
        npcs: [
            // Espírito do Pântano: mesma alma penada da cripta abaixo — dá o gancho da região.
            { x: TILE_SIZE * 4, y: TILE_SIZE * 12, type: 'ghost', role: 'ghost', dialogue: ["A lama guarda o que o mundo esqueceu...", "Os sapos daqui nadam onde você afunda — não lute perto d'água funda.", "No fundo do pântano há uma escada para a Cripta. Meus irmãos vagam lá embaixo... liberte-os."], dialogueIndex: 0 }
        ],
        enemies: [
            { id: 's_spider1', x: TILE_SIZE * 20, y: TILE_SIZE * 1, type: 'crystal_spider', isAlive: true },
            { id: 's_spider2', x: TILE_SIZE * 13, y: TILE_SIZE * 13, type: 'crystal_spider', isAlive: true },
            { id: 's_slime1', x: TILE_SIZE * 3, y: TILE_SIZE * 13, type: 'slime', isAlive: true },
            { id: 's_toad1', x: TILE_SIZE * 8, y: TILE_SIZE * 5, type: 'toad', isAlive: true },
            { id: 's_toad2', x: TILE_SIZE * 17, y: TILE_SIZE * 9, type: 'toad', isAlive: true }
        ],
        chests: [
            { id: 'swamp_chest1', x: TILE_SIZE * 22, y: TILE_SIZE * 14, isOpen: false, gold: 200, item: 'mana_potion' },
            { id: 'swamp_chest2', x: TILE_SIZE * 16, y: TILE_SIZE * 2, isOpen: false, gold: 100, item: 'small_potion' }
        ],
        exits: {
            'P': { map: 'cave', x: 1, y: 1 },
            'E': { map: 'crypt', x: 1, y: 1, notify: 'Você desce à Cripta Esquecida...' }
        }
    },
    crypt: {
        layout: [
            'KKKKKKKKKKKKKKKKKKKKKKKKK',
            'PkkkkkKKkkkkkkkkkKKkkkkkK',
            'KkKKkkKKkkKKKKkkkKKkkKKkK',
            'KkKKkkkkkkKkkKkkkkkkkKKkK',
            'KkkkkKKKkkKkkKkkKKKkkkkkK',
            'KKKkkKKKkkkkkkkkKKKkkKKKK',
            'KkkkkkkkKKkkkkKKkkkkkkkkK',
            'KkKKKKkkKKkkkkKKkkKKKKkkK',
            'KkKkkKkkkkkkkkkkkkKkkKkKK',
            'KkKkkKkKKkkKKkkKKkKkkKkKK',
            'KkkkkkkKKkkKKkkKKkkkkkkkK',
            'KKkKKkkkkkkkkkkkkkkkKKkKK',
            'KkkKKkkKKKkkkkKKKkkKKkkkK',
            'KkkkkkkKKKkkkkKKKkkkkkkkK',
            'KkkkkkkkkkkkkkkkkkkkkkkkK',
            'KKKKKKKKKKKKKKKKKKKKKKKKK'
        ],
        npcs: [
            { x: TILE_SIZE * 12, y: TILE_SIZE * 14, type: 'ghost', role: 'ghost', dialogue: ["Uma alma viva, nestas profundezas...", "Os Esqueletos Guardiões aqui temem o fogo — uma Bola de Fogo os reduz a cinzas.", "Liberte estas almas e a cripta enfim descansará."], dialogueIndex: 0 }
        ],
        enemies: [
            { id: 'crypt_skel1', x: TILE_SIZE * 12, y: TILE_SIZE * 8, type: 'skeleton', isAlive: true },
            { id: 'crypt_skel2', x: TILE_SIZE * 20, y: TILE_SIZE * 3, type: 'skeleton', isAlive: true, elite: true },
            { id: 'crypt_skel3', x: TILE_SIZE * 5, y: TILE_SIZE * 12, type: 'skeleton', isAlive: true },
            { id: 'crypt_golem1', x: TILE_SIZE * 23, y: TILE_SIZE * 14, type: 'golem', isAlive: true }
        ],
        chests: [
            { id: 'crypt_chest1', x: TILE_SIZE * 23, y: TILE_SIZE * 1, isOpen: false, gold: 300, item: 'small_potion' },
            { id: 'crypt_chest2', x: TILE_SIZE * 1, y: TILE_SIZE * 14, isOpen: false, gold: 150, item: 'mana_potion' }
        ],
        exits: {
            'P': { map: 'swamp', x: 17, y: 14 }
        }
    },
    // --- Ato 2, Fase 10: Picos Congelados ---
    // Tiles próprios: 's' = neve (andável), 'S' = paredão de gelo.
    // Acesso: portal Q na sala do Golem de Cristal (requer a Espada de Cristal).
    peaks: {
        layout: [
            'SSSSSSSSSSSSSSSSSSSSSSSSS',
            'PssssssssSSSSsssssssssssS',
            'SssssssssSSSSSssssssssssS',
            'SsssSSsssssssssssssSSsssS',
            'SsssSSsssSSSSSSssssSSsssS',
            'SssssssssssssSSsssssssssS',
            'SSSSsssssssssSSsssSSSSSsS',
            'SsssssssSSssssssssssssssS',
            'SssSSSssssssssssssSSSsssS',
            'SssSSSssSSSSSSSsssSSSsssS',
            'SsssssssssssssSsssssssssS',
            'SssssSSSSsssssSSSSssssssS',
            'SsssssssssssssssssssssEsS',
            'SssssSSsssssssssssSSssssS',
            'SsssssssssssssssssssssssS',
            'SSSSSSSSSSSSSSSSSSSSSSSSS'
        ],
        npcs: [
            { x: TILE_SIZE * 4, y: TILE_SIZE * 2, type: 'hermit', role: 'hermit', dialogue: [], dialogueIndex: 0 }
        ],
        enemies: [
            { id: 'pk_wolf1', x: TILE_SIZE * 7, y: TILE_SIZE * 5, type: 'white_wolf', isAlive: true },
            { id: 'pk_wolf2', x: TILE_SIZE * 20, y: TILE_SIZE * 12, type: 'white_wolf', isAlive: true },
            { id: 'pk_harpy1', x: TILE_SIZE * 17, y: TILE_SIZE * 3, type: 'harpy', isAlive: true },
            { id: 'pk_harpy2', x: TILE_SIZE * 6, y: TILE_SIZE * 10, type: 'harpy', isAlive: true },
            { id: 'pk_harpy3', x: TILE_SIZE * 12, y: TILE_SIZE * 12, type: 'harpy', isAlive: true },
            { id: 'pk_elem1', x: TILE_SIZE * 10, y: TILE_SIZE * 8, type: 'ice_elemental', isAlive: true },
            { id: 'pk_elem2', x: TILE_SIZE * 22, y: TILE_SIZE * 7, type: 'ice_elemental', isAlive: true, elite: true }
        ],
        chests: [
            { id: 'peaks_chest1', x: TILE_SIZE * 23, y: TILE_SIZE * 14, isOpen: false, gold: 350, item: 'mana_potion' }
        ],
        exits: {
            'P': { map: 'cave', x: 23, y: 1 },
            // Portal ardente para o Ato 2, Parte 2 — o gancho está na fala do Eremita.
            'E': { map: 'fortress', x: 1, y: 1,
                   activateQuest: 'clearFortress', achievement: 'fortress',
                   notify: 'Uma onda de calor te engole: a Fortaleza Incandescente!' }
        }
    },
    // --- Ato 2, Fase 11: Fortaleza Incandescente ---
    // Tiles próprios: 'o' = chão de obsidiana (andável), 'O' = parede de obsidiana, 'L' = lava (parede visual).
    // Acesso: portal E nos Picos Congelados.
    fortress: {
        layout: [
            'OOOOOOOOOOOOOOOOOOOOOOOOO',
            'PoooooooooooooooooooooooO',
            'OooooOOoooooLLLoooooooooO',
            'OoooooooooooLLLoooooooooO',
            'OoooooOOOoooooooOOOoooooO',
            'OoooooOoooooooooooooOoooO',
            'OoooooOooLLLoooooooOooooO',
            'OooooooooLLLooooooooooooO',
            'OoOOoooooooooooooooooOOoO',
            'OoOOoooooOOOoooooooooOOoO',
            'OoooooooooooooooooooooooO',
            'OoooooooooLLLoooooooooooO',
            'OoOoooooooLLLooooooooOooO',
            'OoOoooOOOooooooOOOooooooO',
            'OoooooooooooooooooooooooO',
            'OOOOOOOOOOOOQOOOOOOOOOOOO'
        ],
        npcs: [
            { x: TILE_SIZE * 3, y: TILE_SIZE * 1, type: 'smith', role: 'smith', opensShop: true, dialogue: [], dialogueIndex: 0 }
        ],
        enemies: [
            { id: 'ft_sala1', x: TILE_SIZE * 7, y: TILE_SIZE * 3, type: 'salamander', isAlive: true },
            { id: 'ft_sala2', x: TILE_SIZE * 18, y: TILE_SIZE * 10, type: 'salamander', isAlive: true },
            // 3ª salamandra: a missão bringEmbers pede 3 Brasas Eternas e cada salamandra
            // dropa 1 — sem esta, a quest do Ferreiro era impossível (mesmo padrão de
            // bringFeathers: 3 harpias = 3 penas).
            { id: 'ft_sala3', x: TILE_SIZE * 3, y: TILE_SIZE * 7, type: 'salamander', isAlive: true },
            { id: 'ft_imp1', x: TILE_SIZE * 12, y: TILE_SIZE * 7, type: 'imp', isAlive: true },
            { id: 'ft_imp2', x: TILE_SIZE * 5, y: TILE_SIZE * 14, type: 'imp', isAlive: true },
            { id: 'ft_knight1', x: TILE_SIZE * 9, y: TILE_SIZE * 5, type: 'magma_knight', isAlive: true, elite: true },
            { id: 'ft_knight2', x: TILE_SIZE * 16, y: TILE_SIZE * 14, type: 'magma_knight', isAlive: true },
            { id: 'ft_boss', x: TILE_SIZE * 12, y: TILE_SIZE * 14, type: 'flame_lord', isAlive: true }
        ],
        chests: [
            { id: 'fortress_chest1', x: TILE_SIZE * 23, y: TILE_SIZE * 14, isOpen: false, gold: 500, item: 'elixir' }
        ],
        shopItems: ['large_potion', 'mana_potion', 'elixir', 'flame_ring', 'obsidian_band'],
        exits: {
            'P': { map: 'peaks', x: 23, y: 12, notify: 'Você volta ao frio cortante dos Picos.' },
            // Portal final (Fase 12): selado por DUAS missões — resolve o problema de
            // fluxo da Fase 5 (o fim não pode ser alcançado ignorando as regiões).
            'Q': { map: 'citadel', x: 1, y: 1,
                   requiresQuests: ['clearPeaks', 'clearFortress'],
                   requireMsg: 'O portal está selado por dois lacres: um de gelo, um de fogo. Pacifique os Picos e a Fortaleza para quebrá-los.',
                   activateQuest: 'clearCitadel', achievement: 'citadel',
                   notify: 'Uma penumbra sem fim te envolve: a Cidadela do Crepúsculo!' }
        }
    },
    // --- Ato 2, Fase 12: Cidadela do Crepúsculo ---
    // Tiles próprios: 't' = piso do crepúsculo (andável), 'T' = parede da cidadela.
    // Dungeon labiríntica final — o fog of war faz o trabalho de tensão; as Sombras
    // voadoras atravessam paredes e surgem da névoa. Acesso: portal Q da Fortaleza.
    citadel: {
        layout: [
            'TTTTTTTTTTTTTTTTTTTTTTTTT',
            'PtttttttttttTtttttttttttT',
            'TtTTTTTTTTTtTtTTTTTTTTTtT',
            'TtttttttTtttttttTtttttttT',
            'TTTTTtTTTTTTTtTTTTTTTtTTT',
            'TtttttttttTtttttttTtttttT',
            'TtTTTTTTTtTtTTTTTtTTTTTtT',
            'TtttttTtttttttttTtttttttT',
            'TTTTTtTTTTTTTTTtTTTTTTTTT',
            'TtttttttttttTtttttttttttT',
            'TtTTTTTTTTTtTtTTTTTTTTTtT',
            'TtttttTtttttttttttTtttttT',
            'TTTTTtTTTTTTTtTTTTTTTtTTT',
            'TtttttttttttttttttttttttT',
            'TtttttttttttttttttttttttT',
            'TTTTTTTTTTTTTTTTTTTTTTTTT'
        ],
        npcs: [
            { x: TILE_SIZE * 3, y: TILE_SIZE * 1, type: 'warden', role: 'warden', dialogue: [], dialogueIndex: 0 }
        ],
        enemies: [
            { id: 'cd_shade1', x: TILE_SIZE * 6, y: TILE_SIZE * 3, type: 'shade', isAlive: true },
            { id: 'cd_shade2', x: TILE_SIZE * 18, y: TILE_SIZE * 5, type: 'shade', isAlive: true },
            { id: 'cd_shade3', x: TILE_SIZE * 10, y: TILE_SIZE * 11, type: 'shade', isAlive: true },
            { id: 'cd_mage1', x: TILE_SIZE * 20, y: TILE_SIZE * 3, type: 'void_mage', isAlive: true },
            { id: 'cd_mage2', x: TILE_SIZE * 4, y: TILE_SIZE * 9, type: 'void_mage', isAlive: true },
            { id: 'cd_knight1', x: TILE_SIZE * 12, y: TILE_SIZE * 7, type: 'dusk_knight', isAlive: true, elite: true },
            { id: 'cd_knight2', x: TILE_SIZE * 21, y: TILE_SIZE * 9, type: 'dusk_knight', isAlive: true },
            // O trono, no fundo do labirinto: chefe final em 2 fases (Rei -> Avatar).
            { id: 'cd_boss', x: TILE_SIZE * 22, y: TILE_SIZE * 14, type: 'twilight_king', isAlive: true }
        ],
        chests: [
            { id: 'citadel_chest1', x: TILE_SIZE * 1, y: TILE_SIZE * 14, isOpen: false, gold: 600, item: 'elixir' }
        ],
        exits: {
            'P': { map: 'fortress', x: 12, y: 13, notify: 'Você retorna ao calor da Fortaleza.' }
        }
    }
};
