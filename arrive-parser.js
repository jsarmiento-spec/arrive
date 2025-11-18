/*
 * ArriveNow Load Extractor
 * © jumanutrera
 *
 * Extrae:
 *  - Load ID
 *  - Pickup City, ST
 *  - Delivery City, ST
 *
 * Formato final:
 *      7864970 // Buckner, KY - Bluffton, IN //
 */

console.log("Arrive Parser Loaded ✓");

function extractCityState(text) {
    // Detecta "City, ST" o "City, ST 12345"
    const m = text.match(/([A-Za-z][A-Za-z\s]+,\s?[A-Z]{2})/);
    return m ? m[1].trim() : null;
}

(function () {

    /* ---------- LOAD NUMBER ---------- */
    let load = null;
    const loadNode = [...document.querySelectorAll("*")]
        .find(e => e.innerText && e.innerText.match(/Load\s?#?\d{6,8}/));

    if (loadNode) {
        const m = loadNode.innerText.match(/#?(\d{6,8})/);
        if (m) load = m[1];
    }

    /* ---------- STOPS (Pickup + Delivery) ---------- */
    const stopNodes = [...document.querySelectorAll("*")]
        .map(e => e.innerText.trim())
        .filter(t =>
            t.match(/[A-Za-z].+,\s?[A-Z]{2}/) &&  // City, ST
            !t.toLowerCase().includes("map") &&
            !t.toLowerCase().includes("zoom") &&
            !t.toLowerCase().includes("keyboard") &&
            !t.toLowerCase().includes("arrow") &&
            !t.toLowerCase().includes("contact") &&
            !t.toLowerCase().includes("email") &&
            t.length < 40
        );

    const pickup = extractCityState(stopNodes[0] || "");
    const delivery = extractCityState(stopNodes[1] || "");

    if (!load || !pickup || !delivery) {
        alert("❌ No se pudieron extraer correctamente Load, Pickup o Delivery.\nVerifica que la página esté cargada.");
        return;
    }

    /* ---------- RESULTADO FINAL ---------- */
    const result = `${load} // ${pickup} - ${delivery} //`;

    navigator.clipboard.writeText(result)
        .then(() => alert("✔️ Copiado al portapapeles:\n\n" + result))
        .catch(() => alert("✔️ Resultado:\n\n" + result));

})();
