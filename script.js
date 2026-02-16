const cardsData = [
    {
        id: "1",
        visible: false,
        unlockAt: "2026-02-17T01:00:00.000Z",
        img: "./assets/monday.png",
        title: "Carta",
        content: "Te regalo una carta (virtual), te la mando al WhatsApp",
	label: "Lunes"
    },
    {
        id: "2",
        visible: false,
        unlockAt: "2026-02-18T01:00:00.000Z",
        img: "./assets/tuesday.png",
        title: "Peluchín",
        content: "Vamos a pedir el peluche que te dije, para que siempre me recuerdes",
	label: "Martes"
    },
    {
        id: "3",
        visible: false,
        unlockAt: "2026-02-19T01:00:00.000Z",
        img: "./assets/wednesday.png",
        title: "Discord Nitro",
        content: "Nos recuperamos, ¿oki?",
	label: "Miércoles"
    },
    {
        id: "4",
        visible: false,
        unlockAt: "2026-02-20T01:00:00.000Z",
        img: "./assets/thursday.png",
        title: "Robux/COD Pase",
        content: "Elige alguna de las dos, te la patrocino",
	label: "Jueves"
    },
    {
        id: "5",
        visible: false,
        unlockAt: "2026-02-21T01:00:00.000Z",
        img: "./assets/friday.png",
        title: "Carta Real",
        content: "Vamos a gestionar un envío de carta física, con el apoyo de Fedex",
	label: "Viernes"
    },
    {
        id: "6",
        visible: false,
        unlockAt: "2026-02-22T01:00:00.000Z",
        img: "./assets/saturday.png",
        title: "Comida",
        content: "Vamos a pedir comida juntos, toca comer ¿oki?",
	label: "Sábado"
    }

]

function cargarCards() {
    const saved = localStorage.getItem("myYaraCards");
    return saved ? JSON.parse(saved) : cardsData;
}

function guardarEstado(cards) {
    localStorage.setItem("myYaraCards", JSON.stringify(cards));
}

// Cargar Cards

const container = document.getElementById("myCards");


function renderCards(cards) {
    container.innerHTML = "";

    cards.forEach(card => {
        const now = new Date();
        const unlockDate = new Date(card.unlockAt);
        const unlockedByTime = now >= unlockDate;

        const div = document.createElement("div");
        div.classList.add("w-50", "bg-violet-100", "p-4", "rounded-4xl", "hover:bg-violet-200", "border", "border-violet-200")

        if(card.visible) {
            div.innerHTML = `
                <div class="myImageCard w-full h-42 bg-gray-50 rounded-4xl overflow-hidden">
                    <img class="w-full" src="${card.img}" alt="${card.title}">
                </div>
                <div class="myContentCard pt-2">
                    <p class="text-[10px] bg-green-400 inline py-1 px-2 rounded-full text-white">${card.label} (Reclamado)</p>
                    <p class="text-lg font-semibold my-2">${card.title}</p>
                    <p class="text-sm">${card.content}</p>
                </div>
            `
        } else {
            div.innerHTML = `
                <div class="myImageCard w-full h-42 bg-gray-50 rounded-4xl overflow-hidden">
                    <img class="w-full" src="./assets/none.png" alt="Sorpresa...">
                </div>
                <div class="myContentCard pt-2">
                    <p class="text-[10px] bg-gray-400 inline py-1 px-2 rounded-full text-white">${card.label} (No reclamado)</p>
                    <p class="text-lg font-semibold my-2">Sorpresa...</p>
                    ${
                        unlockedByTime
                        ? `<button class="text-sm px-4 py-2  rounded-full bg-sky-400 text-white" data-id=${card.id}>Abrir</button>`
                        : `<p class="text-sm">Estará disponible el ${unlockDate.toLocaleString()}</p>`
                    }
                </div>
            `
        }

        container.appendChild(div)
    })

    
}

container.addEventListener("click", e => {
  if (e.target.tagName === "BUTTON") {
    const id = e.target.dataset.id;

    const cards = cargarCards();
    const card = cards.find(c => c.id === id);

    if (card) {
      card.visible = true;
      guardarEstado(cards);
      renderCards(cards);
    }
  }
});

const cards = cargarCards();
renderCards(cards);