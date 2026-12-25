
window.Games = window.Games || {};

const GameEngine = {
    currentGame: null,
    currentNode: null,
    courtRetryUsed: false,

    start(gameId) {
        const game = Games[gameId];

        if (!game) {
            console.error("Oyun bulunamadı:", gameId);
            return;
        }

        this.currentGame = game;
        this.currentNode = game.start;
        this.courtRetryUsed = false;

        document.getElementById("game-menu").hidden = true;
        document.getElementById("game-screen").hidden = false;

        this.render();
    },

    goTo(nodeId) {
        this.currentNode = nodeId;
        this.render();
    },

    render() {
        const container = document.getElementById("game-content");
        const node = this.currentGame.nodes[this.currentNode];

        if (!node) {
            console.error("Sahne bulunamadı:", this.currentNode);
            return;
        }

        container.innerHTML = "";

        const panel = document.createElement("div");
        panel.className = "game-panel";

        const topbar = document.createElement("div");
        topbar.className = "game-topbar";

        const title = document.createElement("p");
        title.className = "game-title";

        if (
            this.currentGame === Games.kufluosuruk3son1 ||
            this.currentGame === Games.kufluosuruk3son2
        ) {
            title.textContent = "Küflü Osuruk 3";
        } else {
            title.textContent = this.currentGame.title;
        }

        const exitButton = document.createElement("button");
        exitButton.className = "game-exit";
        exitButton.textContent = "ANA MENÜ";

        exitButton.addEventListener("click", () => {
            Navigation.showMenu();
        });

        topbar.append(title, exitButton);
        panel.appendChild(topbar);

        const story = document.createElement("div");
        story.className = "game-story";

        const heading = document.createElement("h2");
        heading.textContent = node.text;
        story.appendChild(heading);

        if (node.description) {
            const description = document.createElement("p");
            description.className = "game-description";
            description.textContent = node.description;
            story.appendChild(description);
        }

        panel.appendChild(story);

        if (node.action === "court") {
            this.showCourt(panel);
        } else if (node.ending) {
            this.showEnding(panel, node);
        } else {
            this.showChoices(panel, node);
        }

        container.appendChild(panel);
    },

    showChoices(panel, node) {
        const choices = document.createElement("div");
        choices.className = "game-choices";

        (node.choices || []).forEach(choice => {
            const button = document.createElement("button");
            button.className = "choice-button";
            button.textContent = choice.label;

            button.addEventListener("click", () => {
                this.goTo(choice.next);
            });

            choices.appendChild(button);
        });

        panel.appendChild(choices);
    },

    showEnding(panel, node) {
        const ending = document.createElement("div");
        ending.className = "game-ending";

        const endingTitle = document.createElement("h2");
        endingTitle.textContent = node.ending;
        ending.appendChild(endingTitle);

        if (node.message) {
            const message = document.createElement("p");
            message.textContent = node.message;
            ending.appendChild(message);
        }

        const gameId = Navigation.getCurrentGameId();
        const nextGame = Navigation.getNextStory(gameId, node.ending);

        if (nextGame) {
            const nextButton = document.createElement("button");
            nextButton.className = "restart-button next-story-button";
            nextButton.textContent = "SONRAKİ HİKÂYE";

            nextButton.addEventListener("click", () => {
                Navigation.openGame(nextGame);
            });

            ending.appendChild(nextButton);
        } else {
            const restart = document.createElement("button");
            restart.className = "restart-button";
            restart.textContent = "YENİDEN BAŞLA";

            restart.addEventListener("click", () => {
                this.start(gameId);
            });

            ending.appendChild(restart);
        }

        const menuButton = document.createElement("button");
        menuButton.className = "game-exit ending-menu-button";
        menuButton.textContent = "ANA MENÜ";

        menuButton.addEventListener("click", () => {
            Navigation.showMenu();
        });

        ending.appendChild(menuButton);
        panel.appendChild(ending);
    },

    showCourt(panel) {
        const game = this.currentGame;

        if (typeof game.resolveCourt !== "function") {
            console.error("Mahkeme sistemi bulunamadı.");
            return;
        }

        let result = game.resolveCourt();

        if (result.next === "retry") {
            if (!this.courtRetryUsed) {
                const retryButton = document.createElement("button");
                retryButton.className = "choice-button";
                retryButton.textContent = "YENİDEN MAHKEMEYE ÇIK";

                retryButton.addEventListener("click", () => {
                    this.courtRetryUsed = true;
                    this.render();
                });

                panel.appendChild(retryButton);
                return;
            }

            while (result.next === "retry") {
                result = game.resolveCourt();
            }
        }

        const resultNode = {
            ending: result.ending || "MAHKEME SONU",
            message: result.text
        };

        this.showEnding(panel, resultNode);
    }
};
