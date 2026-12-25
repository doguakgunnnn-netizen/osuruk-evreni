
document.addEventListener("DOMContentLoaded", () => {
    const gameList = document.getElementById("game-list");

    const games = [
        {
            id: "kufluosuruk1",
            title: "Küflü Osuruk 1",
            description: "Her şeyin başladığı yer."
        },
        {
            id: "kufluosuruk2",
            title: "Küflü Osuruk 2",
            description: "Kokunun sonuçlarıyla yüzleş."
        },
        {
            id: "kufluosuruk3",
            title: "Küflü Osuruk 3",
            description: "Önceki oyunda aldığın sona göre değişen hikâye."
        },
        {
            id: "kufluosuruk4",
            title: "Küflü Osuruk 4",
            description: "Tedavi mi, Akın mı?"
        },
        {
            id: "creepedout1",
            title: "Creeped Out 1",
            description: "Uyandın. Ama yalnız değilsin."
        },
        {
            id: "creepedout2",
            title: "Creeped Out 2",
            description: "Evde neler oluyor?"
        },
        {
            id: "killer",
            title: "Osuruk: KILLER",
            description: "Kaçış planını yap."
        },
        {
            id: "legend",
            title: "Osuruk: LEGEND",
            description: "Hikâyenin devamı."
        }
    ];

    function createButton(text, className, onClick) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = className;
        button.textContent = text;
        button.addEventListener("click", onClick);
        return button;
    }

    function showEndingQuestion() {
        gameList.innerHTML = "";

        const selector = document.createElement("section");
        selector.className = "ending-selector";

        const title = document.createElement("h3");
        title.textContent = "Küflü Osuruk 2'de hangi sonu aldın?";

        const description = document.createElement("p");
        description.textContent =
            "Küflü Osuruk 3'ün hangi hikâyeden başlayacağını seç.";

        const options = document.createElement("div");
        options.className = "ending-options";

        const ending1 = createButton(
            "İYİ SON 1 · ZOMBİ SALGINI",
            "ending-option",
            () => Navigation.openGame("kufluosuruk3son1")
        );

        const ending2 = createButton(
            "İYİ SON 2 · HERKES HASTA",
            "ending-option",
            () => Navigation.openGame("kufluosuruk3son2")
        );

        const back = createButton(
            "GERİ DÖN",
            "selector-back",
            renderMenu
        );

        options.append(ending1, ending2);
        selector.append(title, description, options, back);
        gameList.appendChild(selector);
    }

    function renderMenu() {
        gameList.innerHTML = "";

        games.forEach(game => {
            if (
                game.id !== "kufluosuruk3" &&
                !Games[game.id]
            ) {
                console.error("Oyun yüklenemedi:", game.id);
                return;
            }

            const card = document.createElement("button");
            card.type = "button";
            card.className = "game-card";

            const content = document.createElement("div");

            const title = document.createElement("h3");
            title.textContent = game.title;

            const description = document.createElement("p");
            description.textContent = game.description;

            const status = document.createElement("span");
            status.className = "game-status";
            status.textContent = "OYNA";

            content.append(title, description);
            card.append(content, status);

            card.addEventListener("click", () => {
                if (game.id === "kufluosuruk3") {
                    showEndingQuestion();
                } else {
                    Navigation.openGame(game.id);
                }
            });

            gameList.appendChild(card);
        });
    }

    window.renderGameMenu = renderMenu;

    renderMenu();
});
