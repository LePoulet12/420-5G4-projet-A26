(() => {
    const apercu = document.querySelector("#apercu-arbre");
    const champ = apercu.querySelector("input");
    const dessin = apercu.querySelector("svg");
    const etat = apercu.querySelector("p");
    let derniereGraine;

    function rendreArbre(graine) {
        let valeur = graine >>> 0;
        function tirer(min, max) {
            valeur = (Math.imul(valeur, 1664525) + 1013904223) >>> 0;
            return min + (max - min) * valeur / 4294967296;
        }

        const hauteur = Math.round(tirer(115, 175));
        const nombre = Math.floor(tirer(4, 9));
        const branches = [];
        const feuilles = [];
        const base = 265;

        function feuillage(x, y) {
            const rayon = tirer(17, 32);
            const teinte = tirer(85, 145);
            const lumiere = tirer(29, 49);
            feuilles.push(`<circle cx="${x}" cy="${y}" r="${rayon}" fill="hsl(${teinte}, 52%, ${lumiere}%)"/>`);
        }

        for (let i = 0; i < nombre; i++) {
            const y = base - hauteur * (0.45 + 0.45 * i / (nombre - 1));
            const cote = i % 2 === 0 ? -1 : 1;
            const xBout = 200 + cote * tirer(40, 102);
            const yBout = y - tirer(20, 55);
            branches.push(`<line x1="200" y1="${y}" x2="${xBout}" y2="${yBout}" stroke-width="7"/>`);
            feuillage(xBout, yBout);
        }
        feuillage(200, base - hauteur);

        dessin.innerHTML = `
            <rect width="400" height="300" rx="16" fill="#edf6ef"/>
            <ellipse cx="200" cy="270" rx="87" ry="12" fill="#d3e6d7"/>
            <g stroke="#795238" stroke-linecap="round">
              <line x1="200" y1="${base}" x2="200" y2="${base - hauteur}" stroke-width="${tirer(12, 21)}"/>
              ${branches.join("")}
            </g>
            ${feuilles.join("")}`;
        const memeGraine = graine === derniereGraine;
        derniereGraine = graine;
        etat.textContent = `Graine ${graine} · ${nombre} branches · hauteur du tronc ${hauteur} px` + (memeGraine ? " · Même graine, même arbre." : "");
    }

    apercu.querySelector("form").addEventListener("submit", (evenement) => {
        evenement.preventDefault();
        rendreArbre(champ.valueAsNumber);
    });
    apercu.querySelector('button[type="button"]').addEventListener("click", () => {
        champ.value = (champ.valueAsNumber + 1 + Math.floor(Math.random() * 2147483647)) | 0;
        rendreArbre(champ.valueAsNumber);
    });
    rendreArbre(champ.valueAsNumber);
})();
