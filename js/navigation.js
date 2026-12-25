
const Navigation = {
    storyPath: {
        kufluosuruk1: "kufluosuruk2",
        kufluosuruk2: "kufluosuruk3son1",
        kufluosuruk3son1: "kufluosuruk4",
        kufluosuruk3son2: "kufluosuruk4",
        kufluosuruk4: "creepedout1",
        creepedout1: "creepedout2",
        creepedout2: "killer",
        killer: "legend"
    },

    getCurrentGameId() {
        return Object.keys(Games).find(
            id => Games[id] === GameEngine.currentGame
        );
    },

    getNextStory(gameId, ending) {
        const goodEndings = {
            kufluosuruk1: ["İYİ SON 🏆"],
            kufluosuruk2: ["İYİ SON 1 🏆", "İYİ SON 2 🏆"],
            kufluosuruk3son1: ["İYİ SON 🏆"],
            kufluosuruk3son2: ["İYİ SON 🏆"],
            kufluosuruk4: ["İYİ SON 🏆", "DEVAM SONU"],
            creepedout1: ["AĞIZSIZ SON"],
            creepedout2: ["ÖLDÜRME SONU"],
            killer: ["İYİ SON"]
        };

        if (!goodEndings[gameId]) {
            return null;
        }

        if (!goodEndings[gameId].includes(ending)) {
            return null;
        }

        return this.storyPath[gameId] || null;
    },

    continueStory() {
        const gameId = this.getCurrentGameId();
        const node = GameEngine.currentGame?.nodes[GameEngine.currentNode];

        if (!gameId || !node) {
            this.showMenu();
            return;
        }

        const nextGame = this.getNextStory(gameId, node.ending);

        if (nextGame) {
            this.openGame(nextGame);
        } else {
            this.showMenu();
        }
    },

    showMenu() {
        document.getElementById("game-screen").hidden = true;
        document.getElementById("game-menu").hidden = false;
        document.getElementById("game-content").innerHTML = "";

        GameEngine.currentGame = null;
        GameEngine.currentNode = null;
        GameEngine.courtRetryUsed = false;

        if (window.renderGameMenu) {
            window.renderGameMenu();
        }
    },

    openGame(gameId) {
        GameEngine.start(gameId);
    }
};
