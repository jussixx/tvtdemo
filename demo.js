// ---------- Simple modal content (placeholder pages) ----------
const pages = {
  ecosystem: {
    title: "Laitteet & sovellukset (Teemat 1–2)",
    body: `
      <div class="notice">
        Tämä on demo-sisältö: ideana listata konkreettisesti “mitä meillä on” + “miten varaan” + “mihin sopii”.
      </div>
      <h3 style="margin:0 0 6px; font-size:14px;">Mitä laitteita on?</h3>
      <ul>
        <li>ATK-luokka, pöytäkoneet</li>
        <li>iPad-kärry (25 kpl) – sijainti: [Ullan luokka]</li>
        <li>Chromebook-kärry (xx kpl) – sijainti: [Merjan luokka]</li>
        <li>Dokumenttikamera / mikrofonit – sijainti: [tila]</li>
      </ul>
      <h3 style="margin:14px 0 6px; font-size:14px;">Varaus</h3>
      <ul>
        <li>Varauslinkki: [Tähän sitten kalenteri]</li>
        <li>Varausohje: 3 vaihetta + “viimeistään edellisenä päivänä”</li>
      </ul>
    `,
  },

  culture: {
    title: "Toimintakulttuuri & osaaminen (Teemat 3–4)",
    body: `
      <div class="notice">
        Tavoite: yhteinen linja, ei moralisoiva. Sopii “pelisäännöt”-sivuksi.
      </div>
      <ul>
        <li>Teknologia palvelee pedagogiikkaa.</li>
        <li>Kaiken ei tarvitse olla digia.</li>
        <li>Kokeilut sallittuja – mutta sovellusten käyttöönotto on ohjattua.</li>
        <li>Minimitaso: varaus, peruskäyttö, turvallinen jakaminen.</li>
      </ul>
    `,
  },

  // Privacy-page pidetään edelleen täällä (jos haluat joskus avata sen perinteisenä sivuna),
  // mutta klikissä ohjataan nyt Privacy Hubiin, ei tähän suoraan.
  privacy: {
    title: "Tietosuoja & lisenssit (Teemat 5–6)",
    body: `
      <div class="notice">
        Tämä kannattaa toteuttaa kahtena: (1) tiivis ohjesivu + (2) minisovellus päätöspuuna.
      </div>
      <h3 style="margin:0 0 6px; font-size:14px;">Ennen kuin otat uuden sovelluksen käyttöön</h3>
      <ol style="color:var(--muted);">
        <li>Mikä opetustarve? Onko hyväksytty vaihtoehto jo olemassa?</li>
        <li>Mitä tietoa sovellus käsittelee (A–D)?</li>
        <li>Kirjautuminen, minimitiedot, poistaminen, mainokset/seuranta.</li>
        <li>Tarvittaessa yhteys: TVT / tietosuoja / IT.</li>
      </ol>
      <div style="margin-top:12px;">
        <button class="btn primary" id="launchMiniFromPage">Avaa minisovellus</button>
        <button class="btn" onclick="window.print()">Tulosta PDF-ohjeeksi</button>
      </div>
    `,
  },

  planning: {
    title: "Opetuksen suunnittelu (mallit) (Teemat 5–6)",
    body: `
      <div class="notice">
        Tee korteista “reseptit”: tavoite • kesto • laitteet • ryhmäkoko • tietosuojataso.
      </div>
      <ul>
        <li><strong>Exit ticket</strong> (5 min) — A/B</li>
        <li><strong>Parityö iPadilla</strong> (20 min) — A/B/C</li>
        <li><strong>Videoesitys</strong> (30–45 min) — usein C/D → lupa- ja tallennuslinja</li>
      </ul>
    `,
  },

  quality: {
    title: "Arviointi & laatu (Teemat 7–8)",
    body: `
      <div class="notice">
        Fokus: kevyt arviointi ja vaikutus — ei lisää kuormaa.
      </div>
      <ul>
        <li>1–2 mittaria/jakso: oppilaan tuotos + itsearvio</li>
        <li>“Toimiiko laitejärjestely?” (kitkakohdat ylös)</li>
        <li>Minimilaatu: käytettävyys, saavutettavuus, tietosuoja</li>
      </ul>
    `,
  },

  time: {
    title: "Aikaa kehittymiselle (Teemat 7–8)",
    body: `
      <div class="notice">
        Tämä kannattaa tehdä tosi konkreettiseksi: “10 min tänään” + “30 min yhteisesti”.
      </div>
      <ul>
        <li>Mikrovinkki 10–15 min: yksi taito kerrallaan</li>
        <li>Yhteissuunnittelu: 1 valmis malli / jakso</li>
        <li>Kollegakierros: 1 tunti/kk seuraa toisen toteutusta</li>
      </ul>
    `,
  },
};

const backdrop = document.getElementById("backdrop");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const btnClose = document.getElementById("btnClose");

function openModal(pageKey) {
  const p = pages[pageKey];
  if (!p) return;
  modalTitle.textContent = p.title;
  modalBody.innerHTML = p.body;
  backdrop.style.display = "flex";
  backdrop.setAttribute("aria-hidden", "false");

  // hook mini app button if present
  const launch = document.getElementById("launchMiniFromPage");
  if (launch) launch.addEventListener("click", () => openMiniApp());
}

/* =========================================================
   PRIVACY HUB (2 laatikkoa)
   - Chatbot (lataa ulkoisen html:n: chatbot/chatbot.html)
   - Uusi sovellus käyttöön? (avaa minisovelluksen)
   ========================================================= */

function openPrivacyHub() {
  modalTitle.textContent = "Tietosuoja & lisenssit";
  modalBody.innerHTML = `
    <div class="notice">
      Valitse työkalu. Nämä eivät tallenna mitään. Epävarmoissa tilanteissa kysy TVT/tietosuojalta.
    </div>

    <div class="grid" style="grid-template-columns: repeat(12, 1fr);">
      <a class="tile" href="#" id="openPrivacyChatbot" style="grid-column: span 6;">
        <h3 style="text-align:center;">Chatbot</h3>
        <p>UKK-korttipolku: YouTube, kuvat, kuvaaminen, elokuvat, oppilastiedot…</p>
        <div class="tag"><span class="dot"></span>Nopea ohje</div>
      </a>

      <a class="tile" href="#" id="openNewAppCheck" style="grid-column: span 6;">
        <h3 style="text-align:center;">Uusi sovellus käyttöön?</h3>
        <p>Päätöspuu: käsitelläänkö henkilötietoja, kirjautuminen, selosteet → toimintaohje.</p>
        <div class="tag"><span class="dot"></span>Tietosuojatsekki</div>
      </a>
    </div>

    <div style="margin-top:12px;">
      <button class="btn" id="privacyHubPrint">Tulosta / PDF</button>
    </div>
  `;

  backdrop.style.display = "flex";
  backdrop.setAttribute("aria-hidden", "false");

  modalBody
    .querySelector("#openPrivacyChatbot")
    .addEventListener("click", (e) => {
      e.preventDefault();
      openPrivacyChatbot();
    });

  modalBody.querySelector("#openNewAppCheck").addEventListener("click", (e) => {
    e.preventDefault();
    openNewAppCheck();
  });

  modalBody
    .querySelector("#privacyHubPrint")
    .addEventListener("click", () => window.print());
}

async function openPrivacyChatbot() {
  modalTitle.textContent = "Chatbot – Tietosuoja & lisenssit";

  // Ladataan ulkoinen chatbot HTML modaalin sisään.
  // Huom: fetch toimii luotettavasti, kun sivu ajetaan http(s):n yli (ei file://).
  modalBody.innerHTML = `
    <div class="notice">
      Ladataan chatbot…
    </div>
  `;

  backdrop.style.display = "flex";
  backdrop.setAttribute("aria-hidden", "false");

  try {
    modalBody.innerHTML = `
    <iframe
      src="./chatbot/chatbot.html"
      title="Tietosuoja-chatbot"
      style="
        width:100%;
        height:70vh;
        border:1px solid var(--line);
        border-radius:18px;
        background:transparent;
      ">
    </iframe>

    <div style="margin-top:12px;">
      <button class="btn" id="backToHub">⬅️ Takaisin valintaan</button>
    </div>
  `;

    modalBody
      .querySelector("#backToHub")
      .addEventListener("click", openPrivacyHub);
  } catch (err) {
    modalBody.innerHTML = `
    <div class="notice">
      Chatbotin avaaminen epäonnistui. Varmista että polku <strong>chatbot/chatbot.html</strong> on oikein.
    </div>
    <button class="btn primary" id="backToHub">Takaisin valintaan</button>
  `;
    modalBody
      .querySelector("#backToHub")
      .addEventListener("click", openPrivacyHub);
  }
}

function openNewAppCheck() {
  // Tämä ohjaa suoraan minisovellukseen (“Uusi sovellus käyttöön?”)
  openMiniApp();
}

/* =========================================================
   MODAL close
   ========================================================= */

function closeModal() {
  backdrop.style.display = "none";
  backdrop.setAttribute("aria-hidden", "true");
  modalBody.innerHTML = "";
}

btnClose.addEventListener("click", closeModal);
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) closeModal();
});

/* =========================================================
   TILE click: PRIVACY -> HUB (ei suoraan botille)
   ========================================================= */

document.getElementById("tiles").addEventListener("click", (e) => {
  const tile = e.target.closest(".tile");
  if (!tile) return;
  e.preventDefault();

  const key = tile.dataset.open;

  if (key === "privacy") {
    openPrivacyHub();
    return;
  }

  openModal(key);
});

/* =========================================================
   Print button
   ========================================================= */

document
  .getElementById("btnPrint")
  ?.addEventListener("click", () => window.print());

/* =========================================================
   MINI APP: privacy decision helper
   ========================================================= */

const miniAppTemplate = () => `
  <div class="notice">
    Minisovellus on päätöspuu. Se ei tallenna mitään. Täytä vain “kyllä/ei/valinta” ja saat ohjeen + kenelle eskaloida.
  </div>

  <div class="qa" id="qa">
    ${question("q_data", "1) Mitä tietoa sovellus käsittelee?", [
      ["A", "Ei henkilötietoja (ei kirjautumista)"],
      ["B", "Vähäiset (nimimerkki / etunimi)"],
      ["C", "Henkilötiedot (nimi+sähköposti/tunniste, luokka tms.)"],
      ["D", "Arkaluonteinen (tuki, arviointi, terveys, kurinpito tms.)"],
    ])}

    ${question("q_login", "2) Vaatiiko sovellus oppilaille kirjautumisen?", [
      ["no", "Ei kirjautumista"],
      ["sso", "Kyllä – koulun SSO (Google/M365 tms.)"],
      ["yes", "Kyllä – erilliset tunnukset (opettaja/oppilaat)"],
    ])}

    ${question(
      "q_ads",
      "3) Onko mainoksia/profilointia oppilaille tai epäselvää seurantaa?",
      [
        ["no", "Ei / tiedossa ei ole"],
        ["unsure", "Epäselvää"],
        ["yes", "Kyllä"],
      ],
    )}

    ${question(
      "q_policy",
      "4) Löytyykö selkeä tietosuojaseloste (Privacy Policy) ja sopimustuki (DPA) tarvittaessa?",
      [
        ["yes", "Kyllä"],
        ["unsure", "Epäselvää / en löydä"],
        ["no", "Ei"],
      ],
    )}
  </div>

  <div class="result" id="result" aria-live="polite"></div>
`;

function question(id, label, opts) {
  const buttons = opts
    .map(
      ([val, txt]) =>
        `<div class="opt" role="button" tabindex="0" data-q="${id}" data-v="${val}">${txt}</div>`,
    )
    .join("");
  return `
    <div class="q" data-id="${id}">
      <label>${label}</label>
      <div class="options">${buttons}</div>
    </div>
  `;
}

function openMiniApp() {
  modalTitle.textContent = "Uusi sovellus käyttöön? (tietosuojatsekki)";
  modalBody.innerHTML = miniAppTemplate();
  backdrop.style.display = "flex";
  backdrop.setAttribute("aria-hidden", "false");

  modalBody.querySelectorAll(".opt").forEach((btn) => {
    btn.addEventListener("click", () => selectOption(btn));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectOption(btn);
      }
    });
  });

  renderResult();
}

function selectOption(btn) {
  const q = btn.dataset.q;
  const all = modalBody.querySelectorAll(`.opt[data-q="${q}"]`);
  all.forEach((x) => (x.dataset.selected = "false"));
  btn.dataset.selected = "true";
  renderResult();
}

function getAnswer(qid) {
  const sel = modalBody.querySelector(
    `.opt[data-q="${qid}"][data-selected="true"]`,
  );
  return sel ? sel.dataset.v : null;
}

function renderResult() {
  const data = getAnswer("q_data");
  const login = getAnswer("q_login");
  const ads = getAnswer("q_ads");
  const policy = getAnswer("q_policy");

  let level = "warn";
  let heading = "Täytä valinnat, niin saat ohjeen.";
  let bullets = [];
  let contact = "TVT-vastaava";

  const redFlags = [];
  if (ads === "yes")
    redFlags.push(
      "Mainokset/profilointi oppilaille → yleensä stop tai vaatii keskitetyn hyväksynnän.",
    );
  if (policy === "no")
    redFlags.push("Tietosuojaseloste/DPA puuttuu → stop, kunnes selvitetty.");

  if (data === "A" || data === "B") {
    level = "ok";
    heading =
      "Kevyt käyttöönotto mahdollinen (A–B), kun pidät datan minimissä.";
    bullets.push("Käytä nimimerkkejä/etunimeä, vältä oppilaslistojen syöttöä.");
    bullets.push(
      "Älä tallenna oppilastöitä palveluun, ellei se ole hyväksytty käytäntö.",
    );
    contact = "TVT-vastaava (tarvittaessa)";
  }

  if (data === "C") {
    level = "warn";
    heading =
      "Henkilötietoja (C): älä ota käyttöön omin päin — pyydä arviointi.";
    bullets.push(
      "Tarvitaan linjaus + usein DPA/sopimus ja hyväksytty käyttötapa.",
    );
    contact = "TVT-vastaava + tietosuojavastaava";
  }

  if (data === "D") {
    level = "bad";
    heading =
      "Arkaluonteinen data (D): käytännössä aina erillinen hyväksyntä ja sopimus.";
    bullets.push("Älä käytä opetuksessa ennen päätöstä.");
    contact = "Tietosuojavastaava + rehtori + IT";
  }

  if (login === "yes") {
    level = data === "A" || data === "B" ? "warn" : level;
    bullets.push(
      "Erilliset oppilastunnukset/salasanat → ei suositella (hallinta- ja tietosuojariski).",
    );
    contact = "IT + TVT-vastaava";
  }
  if (login === "sso")
    bullets.push(
      "SSO (Google/M365) helpottaa hallintaa — silti data- ja sopimusasiat ratkaisevat.",
    );
  if (login === "no")
    bullets.push("Ei kirjautumista: usein helpoin A–B -tason käyttö.");

  if (redFlags.length) {
    level = "bad";
    heading =
      "Stop: yksi tai useampi punainen lippu vaatii selvityksen ennen käyttöä.";
    bullets = [...redFlags, ...bullets];
    contact = "TVT-vastaava + tietosuojavastaava";
  }

  const badgeLabel =
    level === "ok"
      ? "Vihreä (OK)"
      : level === "warn"
        ? "Keltainen (selvitettävää)"
        : "Punainen (stop)";

  const result = modalBody.querySelector("#result");
  if (!result) return;

  result.innerHTML = `
    <div class="badge ${level}">
      <span class="dot"></span>
      <span>${badgeLabel}</span>
    </div>
    <h3>${heading}</h3>
    <p><strong>Seuraava yhteys:</strong> ${contact}</p>
    <ul>${bullets
      .filter(Boolean)
      .map((b) => `<li>${b}</li>`)
      .join("")}</ul>
    <div class="actions">
      <button class="btn primary" onclick="window.print()">Tulosta tästä PDF</button>
      <button class="btn" onclick="navigator.clipboard?.writeText(document.getElementById('result').innerText)">Kopioi ohje</button>
      <button class="btn" id="backToPrivacyHub">Takaisin valintaan</button>
    </div>
    <div style="margin-top:10px; color:var(--muted); font-size:12px;">
      Huom: Sovita tekstit koulun/kunnan virallisiin periaatteisiin ja linkitä hyväksytyt sovellukset.
    </div>
  `;

  modalBody
    .querySelector("#backToPrivacyHub")
    .addEventListener("click", openPrivacyHub);
}

/* =========================================================
   Top buttons (jos sinulla on ne): avaa HUB (ei suoraan botille)
   ========================================================= */

document
  .getElementById("btnOpenMiniApp")
  ?.addEventListener("click", openPrivacyHub);
document
  .getElementById("btnOpenMiniApp2")
  ?.addEventListener("click", openPrivacyHub);

/* =========================================================
   Search: jos haku osuu tietosuojaan, avaa HUB (ei pages.privacy)
   ========================================================= */

function runSearch() {
  const q = (document.getElementById("search").value || "").toLowerCase();

  if (!q) {
    openPrivacyHub();
    return;
  }

  if (q.includes("tieto") || q.includes("lisens") || q.includes("sovellus")) {
    openPrivacyHub();
    return;
  }

  if (q.includes("varaa") || q.includes("ipad") || q.includes("lait"))
    return openModal("ecosystem");
  if (q.includes("arvio") || q.includes("laatu")) return openModal("quality");
  if (q.includes("aika") || q.includes("koulut")) return openModal("time");
  return openModal("planning");
}

document.getElementById("btnSearch")?.addEventListener("click", runSearch);
document.getElementById("search")?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") runSearch();
});
