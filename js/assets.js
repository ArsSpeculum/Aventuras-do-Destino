// --- PRÉ-CARREGAMENTO DE ASSETS ---
function preloadAssets() {
    const assetPromises = [];
    for (const key in assets) {
        const promise = new Promise((resolve, reject) => {
            const img = new Image();
            img.src = assets[key];
            img.onload = () => { imageCache[key] = img; resolve(); };
            img.onerror = (err) => { console.error(`Falha ao carregar asset: ${key}`); reject(err); };
        });
        assetPromises.push(promise);
    }
    return Promise.all(assetPromises);
}
