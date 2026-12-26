/* Bismillah */

/*

live-cards.js - the website of Ozden Learn v0.1

SIX PROJECTS OF THE LESSONS AS SMALL CARDS THAT LIVE, around the first words of the page: the rocket flies to its star,
the snake eats, the clock shows the time of the visitor, the dice are thrown, a game of tic-tac-toe is played, the color
dictionary finds a color. A card opens its lesson.
- WHERE: on a wide window three at each side of the title; on a smaller one a row under the buttons (three on a phone,
  where they are only pictures: the lessons need a wider screen).
- THE MOTION: one card plays at a time, the next one some seconds later; the clock ticks by itself, and every card floats
  a few pixels. Under the mouse a card stands straight and plays at once. Nothing moves while the cards are not seen or
  with prefers-reduced-motion.
- THE PAGES OF THE CARDS are drawn on 600 x 420 as in the app (its ui/start-drawings.js) and made smaller. Their pictures
  are the ones of the lessons (images/cards/).

Started Date: December 2026
Webpage: https://bug7a.github.io/ozden-learn/

Copyright 2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

// room: the space at the sides of the window. frame: the white line around the page of a card
const LIVE_CARDS = {
    wideWindow: 1260, // from here on there is room at the sides of the title
    largeWindow: 1720, // from here on the cards have their largest size
    rowGap: 16, narrowRowGap: 10,
    frame: 0.024, round: 0.045, // of the width of a card
    slack: 14, // over and under the row: a tilted card is higher
    firstPlay: 1200, nextPlay: 1900, playTime: 2500, // ms: the longest play takes playTime
    floatHeight: 5, floatTime: 3600, // px, ms
    hoverScale: 1.06,
    nameHeight: 28, nameSize: 13,
};
// The colors of the pages are the ones the lessons end with
const CARD_PAGE = {
    width: 600, height: 420, blue: "#689BD2", gray: Black(0.22),
    colors: { rocket: "midnightblue", snake: "#EAF4EA", dice: "skyblue", clock: "tomato", "tic-tac-toe": "whitesmoke", colors: "whitesmoke" },
};
const CARD_EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";

// The ground behind the first words and the frame of the cards. The light one: the ground of the cover of the course
const CARD_LOOKS = {
    light: { ground: "#F7EFDF", frame: "#FFFFFF", shadow: "0px 10px 26px rgba(80, 60, 20, 0.20)" },
    dark: { ground: "#26221A", frame: "#3B372E", shadow: "0px 10px 26px rgba(0, 0, 0, 0.45)" },
};

const GROUND_FADE = 190; // px: how long the end of the ground is
const GROUND_LEAD = 30; // px: it begins to fade so far over the next part

// The cards in the order they play. side: -1 left, 1 right of the title
// space: from the middle of the page to the inner edge of the card, top: from the top of the hero, width; each is
// [on the smallest wide window, on a large one]. phone: also in the row of a phone
const CARDS = [
    { key: "rocket", side: -1, space: [432, 520], top: [160, 158], width: [180, 236], tilt: -4, phone: 1 },
    { key: "snake", side: 1, space: [432, 520], top: [164, 164], width: [180, 236], tilt: 4, phone: 1 },
    { key: "dice", side: -1, space: [326, 372], top: [318, 322], width: [170, 202], tilt: 3 },
    { key: "clock", side: 1, space: [312, 352], top: [18, 18], width: [170, 196], tilt: -3 },
    { key: "tic-tac-toe", side: -1, space: [312, 352], top: [18, 18], width: [170, 196], tilt: 3, phone: 1 },
    { key: "colors", side: 1, space: [326, 372], top: [322, 324], width: [170, 202], tilt: -3 },
];

// *** THE MOTION OF THE PARTS

const isLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// The part is already in its last place or look; this shows the way to it
const showWay = function (part, keyframes, duration, easing = CARD_EASE) {
    if (isLessMotion.matches) return;
    part.elem.animate(keyframes, { duration: duration, easing: easing });
};

const popIn = function (part) {
    showWay(part, { scale: [0.6, 1], opacity: [0, 1] }, 250);
};

const press = function (button) {
    showWay(button, { scale: [1, 0.92, 1], filter: ["brightness(1)", "brightness(0.85)", "brightness(1)"] }, 300);
};

// *** THE PAGES OF THE CARDS: each draws its page into the open box and returns the function that plays it

const cardPicture = function (name, left, top, size) {
    const picture = Icon({ left: left, top: top, width: size, height: size, alt: "" });
    picture.load("images/cards/" + name + ".svg");
    return picture;
};

const cardBox = function (left, top, width, height, color) {
    return Box({ left: left, top: top, width: width, height: height, color: color, round: 4 });
};

const CARD_PAGES = {};

// The rocket flies to the star, takes it, and there is another star
CARD_PAGES["rocket"] = function (face) {
    const ROCKET = 130, STAR = 110;
    // The middle of each star, and the turn of the rocket on its way to it
    const STARS = [
        { x: 435, y: 125, turn: 55 }, { x: 480, y: 310, turn: 166 }, { x: 150, y: 120, turn: 300 }, { x: 235, y: 300, turn: 515 },
    ];
    let place = { x: 235, y: 300 };
    let next = 0;

    const star = cardPicture("star", STARS[0].x - STAR / 2, STARS[0].y - STAR / 2, STAR);
    const rocket = cardPicture("rocket", place.x - ROCKET / 2, place.y - ROCKET / 2, ROCKET);
    let turn = 45;
    rocket.css = { rotate: turn + "deg" };

    return function () {
        const goal = STARS[next];
        const isNewRound = (next == 0 && turn > 360);
        if (isNewRound) turn -= 360;
        const FLIGHT = 1300;
        rocket.left = goal.x - ROCKET / 2;
        rocket.top = goal.y - ROCKET / 2;
        rocket.css = { rotate: goal.turn + "deg" };
        showWay(rocket, { rotate: [turn + "deg", goal.turn + "deg", goal.turn + "deg"], offset: [0, 0.35, 1] }, FLIGHT, "ease-out");
        showWay(rocket, { translate: [(place.x - goal.x) + "px " + (place.y - goal.y) + "px", "0px 0px"] }, FLIGHT, "cubic-bezier(0.6, 0, 0.3, 1)");
        place = goal;
        turn = goal.turn;
        next = (next + 1) % STARS.length;
        face.after(FLIGHT * 0.8, function () {
            star.left = STARS[next].x - STAR / 2;
            star.top = STARS[next].y - STAR / 2;
            popIn(star);
        });
    };
};

// The snake goes round one way, and eats what is on it; at the end of the round it is short again
CARD_PAGES["snake"] = function (face) {
    const CELL = 60, PART = 56, FIRST_LENGTH = 5, STEP_TIME = 170;
    // [column, row] of every cell of the way; the snake starts on the first five
    const WAY = [[2, 4], [3, 4], [4, 4], [4, 3], [4, 2], [5, 2], [6, 2], [7, 2], [7, 3], [7, 4], [7, 5], [6, 5], [5, 5], [4, 5], [3, 5], [2, 5], [1, 5], [1, 4]];
    const FOODS = [7, 11, 15, 1, 4]; // cells of the way
    let head = FIRST_LENGTH - 1;
    let length = FIRST_LENGTH;
    let nextFood = 0;

    const cells = WAY.map(function (cell) { return cardBox(30 + cell[0] * CELL, cell[1] * CELL, PART, PART, "#2E8B57"); });
    const food = cardBox(0, 0, PART, PART, "#D9573F");

    const paint = function () {
        cells.forEach(function (cell, i) {
            const fromHead = (head - i + WAY.length) % WAY.length;
            cell.visible = (fromHead < length) ? 1 : 0;
        });
    };
    const placeFood = function () {
        const cell = WAY[FOODS[nextFood]];
        food.left = 30 + cell[0] * CELL;
        food.top = cell[1] * CELL;
    };
    const eat = function () {
        nextFood = (nextFood + 1) % FOODS.length;
        length = (nextFood == 0) ? FIRST_LENGTH : length + 1;
        placeFood();
        popIn(food);
        showWay(cells[head], { scale: [1, 1.2, 1] }, 250);
    };
    const step = function () {
        head = (head + 1) % WAY.length;
        const isFood = (head == FOODS[nextFood]);
        if (isFood) eat();
        paint();
        if (!isFood) face.after(STEP_TIME, step);
    };

    placeFood();
    paint();
    return step;
};

// The button is pressed, the dice are thrown
CARD_PAGES["dice"] = function (face) {
    const DIE = 120, DOT = 22, THROWS = 7, THROW_TIME = 90;
    const SPOTS = [24, 49, 74]; // the middle of a dot from the edge of a die: %, less half a dot
    // The dots of each number: the places 0-8 of a 3 x 3 grid
    const NUMBERS = [[4], [2, 6], [2, 4, 6], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];

    const createDie = function (left, number) {
        const die = startBox(left, 80, DIE, DIE, { color: "#FFFFFF", round: 18, border: 3, borderColor: "#C9CED4" });
            die.dots = Array.from({ length: 9 }, function (none, i) {
                const inner = DIE - 6;
                const x = inner * SPOTS[i % 3] / 98 - DOT / 2;
                const y = inner * SPOTS[Math.floor(i / 3)] / 98 - DOT / 2;
                return Box({ left: x, top: y, width: DOT, height: DOT, color: "#2F3338", round: DOT / 2 });
            });
        endBox();
        die.showNumber = function (value) {
            die.dots.forEach(function (dot, i) { dot.visible = NUMBERS[value - 1].includes(i) ? 1 : 0; });
        };
        die.showNumber(number);
        return die;
    };

    const dice = [createDie(165, 5), createDie(315, 2)];
    const button = cardBox(225, 270, 150, 60, "#FFFFFF");

    const throwDice = function (left) {
        dice.forEach(function (die) { die.showNumber(random(1, 6)); });
        if (left > 1) face.after(THROW_TIME, function () { throwDice(left - 1); });
    };
    return function () {
        press(button);
        if (isLessMotion.matches) return;
        const TIME = THROWS * THROW_TIME;
        showWay(dice[0], { rotate: ["0deg", "-14deg", "10deg", "0deg"], translate: ["0px 0px", "-8px -22px", "4px 0px", "0px 0px"] }, TIME, "ease-out");
        showWay(dice[1], { rotate: ["0deg", "16deg", "-9deg", "0deg"], translate: ["0px 0px", "8px -26px", "-4px 0px", "0px 0px"] }, TIME, "ease-out");
        throwDice(THROWS);
    };
};

// The time of the visitor. It ticks by itself, so it has nothing to play
CARD_PAGES["clock"] = function (face) {
    const hands = {};
    cardPicture("clock-face", 150, 60, 300);
    ["hour", "minute", "second"].forEach(function (name) { hands[name] = cardPicture("clock-" + name, 150, 60, 300); });

    const showTime = function () {
        const now = new Date(Date.now());
        const minutes = now.getMinutes() + now.getSeconds() / 60;
        hands.hour.css = { rotate: (now.getHours() % 12 + minutes / 60) * 30 + "deg" };
        hands.minute.css = { rotate: minutes * 6 + "deg" };
        hands.second.css = { rotate: now.getSeconds() * 6 + "deg" };
        hands.second.visible = isLessMotion.matches ? 0 : 1;
    };
    showTime();
    face.every(1000, showTime);
    return null;
};

// X makes two threats at once and wins; the next time the same game is played again
CARD_PAGES["tic-tac-toe"] = function (face) {
    const CELL = 92, STEP = 104, MOVE_TIME = 420;
    const MOVES = [["x", 0], ["o", 1], ["x", 4], ["o", 8], ["x", 6], ["o", 3], ["x", 2]];
    const FIRST_MOVES = 4; // already played on the first view
    const WIN = [2, 4, 6];
    const placeOf = function (cell) { return [150 + (cell % 3) * STEP, 60 + Math.floor(cell / 3) * STEP]; };

    for (let i = 0; i < 9; i++) cardBox(placeOf(i)[0], placeOf(i)[1], CELL, CELL, "#FFFFFF");
    const marks = MOVES.map(function (move, i) {
        const mark = cardPicture("xox-" + move[0], placeOf(move[1])[0], placeOf(move[1])[1], CELL);
        mark.cell = move[1];
        mark.visible = (i < FIRST_MOVES) ? 1 : 0;
        return mark;
    });

    const showWin = function () {
        marks.filter(function (mark) { return WIN.includes(mark.cell); }).forEach(function (mark, i) {
            face.after(i * 90, function () { showWay(mark, { scale: [1, 1.18, 1] }, 350); });
        });
    };
    const play = function (i) {
        if (i == MOVES.length) return showWin();
        marks[i].visible = 1;
        popIn(marks[i]);
        face.after(MOVE_TIME, function () { play(i + 1); });
    };
    return function () {
        const isPlayed = marks[MOVES.length - 1].visible;
        marks.slice(FIRST_MOVES).forEach(function (mark) { mark.visible = 0; });
        face.after(isPlayed ? MOVE_TIME : 0, function () { play(FIRST_MOVES); });
    };
};

// A name is typed (a gray line that grows), the button is pressed, and the color is there
CARD_PAGES["colors"] = function (face) {
    const COLORS = ["#D9573F", "#2E8B57", "#F5B82E", "#7A45B0", "#2467B8"];
    const NAMES = [96, 120, 78, 132, 88]; // px: how long the name of each is
    const TYPE_TIME = 600;
    let chosen = 0;

    cardBox(60, 60, 180, 50, "#FFFFFF");
    const name = cardBox(76, 77, NAMES[0], 16, CARD_PAGE.gray);
    const button = cardBox(256, 60, 100, 50, CARD_PAGE.blue);
    const answer = cardBox(60, 210, 300, 150, COLORS[0]);
    const rows = COLORS.map(function (color, i) { return cardBox(420, 66 + i * 44, 120, 16, CARD_PAGE.gray); });

    const showColor = function () {
        const old = answer.color;
        answer.color = COLORS[chosen];
        showWay(answer, { backgroundColor: [old, COLORS[chosen]], scale: [0.96, 1] }, 350);
        rows.forEach(function (row, i) { row.color = (i == chosen) ? COLORS[chosen] : CARD_PAGE.gray; });
    };
    showColor();
    return function () {
        chosen = (chosen + 1) % COLORS.length;
        name.width = NAMES[chosen];
        showWay(name, { clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] }, TYPE_TIME, "steps(6, end)");
        face.after(TYPE_TIME, function () {
            press(button);
            showColor();
        });
    };
};

// *** THE CARDS

// BOX: a project in a white frame, a little tilted; it opens its lesson. card.play(): its page plays once
Site.createLiveCard = function (item) {
    const title = TX.projects.names[item.key].title;
    let isPlaying = 0;

    const card = startBox({ left: 0, top: 0, clipContent: 0 });
        // BOX: the page of the project
        card.face = startBox({ left: 0, top: 0, width: CARD_PAGE.width, height: CARD_PAGE.height, color: CARD_PAGE.colors[item.key], clipContent: 1 });
            const playPage = CARD_PAGES[item.key](card.face);
        endBox();
        // LABEL: the name of the project, over the lower edge of its page
        card.lblName = Label({
            left: 0, top: 0, height: LIVE_CARDS.nameHeight, lineHeight: LIVE_CARDS.nameHeight + "px", text: title, bold: 1,
            fontSize: LIVE_CARDS.nameSize, textAlign: "center", textColor: SITE_COLORS.text, opacity: 0,
        });
        card.lblName.setMotion("opacity 0.2s");
    endBox();

    card.play = function () {
        if (!playPage || isPlaying || isLessMotion.matches) return;
        isPlaying = 1;
        playPage();
        card.after(LIVE_CARDS.playTime, function () { isPlaying = 0; });
    };

    // The place in the box of the cards and the width
    card.setPlace = function (left, top, width) {
        const frame = Math.round(width * LIVE_CARDS.frame);
        const scale = (width - frame * 2) / CARD_PAGE.width;
        card.left = left;
        card.top = top;
        card.width = width;
        card.height = Site.getCardHeight(width);
        card.round = Math.round(width * LIVE_CARDS.round);
        card.lblName.width = width;
        card.lblName.top = card.height - LIVE_CARDS.nameHeight;
        card.lblName.round = [0, 0, card.round, card.round];
        card.face.left = frame;
        card.face.top = frame;
        card.face.round = Math.round(width * LIVE_CARDS.round * 0.6 / scale);
        card.face.css = { transform: "scale(" + scale + ")", transformOrigin: "0 0" };
    };

    // WHY rotate and scale of CSS: the floating is the translate of the same box
    card.setMotion("rotate 0.25s " + CARD_EASE + ", scale 0.25s " + CARD_EASE);
    card.css = { rotate: item.tilt + "deg" };
    Site.makeLink(card, "", Site.fill(TX.projects.open, { title: title }), function () { if (!Site.isNarrow) Site.openApp(item.key); });
    // Under the mouse, and with the keyboard on it: straight, a little larger, with its name
    const setUp = function (isAsked) {
        const isUp = isAsked && !Site.isNarrow;
        card.css = { rotate: (isUp ? 0 : item.tilt) + "deg", scale: isUp ? LIVE_CARDS.hoverScale : 1, zIndex: isUp ? 1 : 0 };
        card.lblName.opacity = isUp ? 1 : 0;
        if (isUp) card.play();
    };
    card.onHoverChange(function (self, isOver) { setUp(isOver); });
    card.on("focus", function () { if (card.elem.matches(":focus-visible")) setUp(true); });
    card.on("blur", function () { setUp(false); });
    Site.onTheme(function (theme) {
        const look = theme.isLight ? CARD_LOOKS.light : CARD_LOOKS.dark;
        card.color = look.frame;
        card.lblName.color = look.frame;
        card.css = { boxShadow: look.shadow };
    });
    return card;
};

Site.getCardHeight = function (width) {
    const frame = Math.round(width * LIVE_CARDS.frame);
    return Math.round((width - frame * 2) * CARD_PAGE.height / CARD_PAGE.width) + frame * 2;
};

// BOX: the six cards, for the hero, right after its first words (sections.js)
Site.createLiveCards = function () {
    const cards = startBox({ left: 0, top: 0, width: "100%", height: 0, color: "transparent", clipContent: 0 });
        cards.items = CARDS.map(Site.createLiveCard);
    endBox();

    // Between the size of the smallest wide window and the one of a large window
    const between = function (sizes, part) { return Math.round(sizes[0] + (sizes[1] - sizes[0]) * part); };

    const placeAtSides = function (width) {
        const part = Math.min(1, (page.width - LIVE_CARDS.wideWindow) / (LIVE_CARDS.largeWindow - LIVE_CARDS.wideWindow));
        cards.css = { position: "absolute" };
        cards.height = 0;
        CARDS.forEach(function (item, i) {
            const cardWidth = between(item.width, part);
            const space = between(item.space, part);
            const left = width / 2 + (item.side == 1 ? space : -space - cardWidth);
            cards.items[i].visible = 1;
            cards.items[i].setPlace(left, between(item.top, part), cardWidth);
        });
    };
    const placeInRow = function (width, isNarrow) {
        const shown = CARDS.filter(function (item) { return !isNarrow || item.phone; });
        const gap = isNarrow ? LIVE_CARDS.narrowRowGap : LIVE_CARDS.rowGap;
        const cardWidth = Math.floor((width - gap * (shown.length - 1)) / shown.length);
        cards.css = { position: "relative" };
        cards.height = Site.getCardHeight(cardWidth) + LIVE_CARDS.slack * 2;
        CARDS.forEach(function (item, i) {
            const place = shown.indexOf(item);
            cards.items[i].visible = (place == -1) ? 0 : 1;
            if (place != -1) cards.items[i].setPlace(place * (cardWidth + gap), LIVE_CARDS.slack, cardWidth);
        });
    };
    Site.onLayout(function (isNarrow) {
        const side = isNarrow ? SITE_SIZE.narrowSide : SITE_SIZE.side;
        const width = Math.min(SITE_SIZE.contentWidth, page.width - side * 2);
        if (page.width >= LIVE_CARDS.wideWindow) placeAtSides(width);
        else placeInRow(width, isNarrow);
        cards.items.forEach(function (card) {
            card.clickable = isNarrow ? 0 : 1;
            card.role = isNarrow ? "img" : "link";
            card.tabIndex = isNarrow ? -1 : 0;
        });
    });

    Site.moveLiveCards(cards);
    return cards;
};

// The cards float, and play one after the other, while they are seen
Site.moveLiveCards = function (cards) {
    let isSeen = false;
    let next = 0;
    const floats = cards.items.map(function (card, i) {
        const time = LIVE_CARDS.floatTime + i * 420; // WHY not the same time: they would go up and down together
        const float = card.elem.animate({ translate: ["0px 0px", "0px " + -LIVE_CARDS.floatHeight + "px"] },
            { duration: time, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
        float.pause();
        return float;
    });
    const refresh = function () {
        const isMoving = isSeen && !isLessMotion.matches;
        floats.forEach(function (float) {
            if (isMoving) float.play();
            else float.pause();
        });
    };
    const playNext = function () {
        const isMouseOver = cards.items.some(function (card) { return card.elem.matches(":hover"); });
        if (!isSeen || document.hidden || isMouseOver) return;
        for (let i = 0; i < CARDS.length; i++) {
            const card = cards.items[next];
            next = (next + 1) % CARDS.length;
            if (card.visible && CARDS[cards.items.indexOf(card)].key != "clock") return card.play();
        }
    };

    const observer = new IntersectionObserver(function (entries) {
        isSeen = entries[entries.length - 1].isIntersecting;
        refresh();
    });
    observer.observe(cards.items[0].elem);
    isLessMotion.addEventListener("change", refresh);
    cards.after(LIVE_CARDS.firstPlay, function () {
        playNext();
        cards.every(LIVE_CARDS.nextPlay, playNext);
    });
};

// BOX: the warm ground behind the first words and the cards; it ends softly behind the part under them (why)
Site.createHeroGround = function (section, why) {
    section.css = { isolation: "isolate" }; // WHY: the ground is behind the texts and in front of the page
    const ground = createIn(section, function () { return Box({ left: 0, top: 0, width: "100%", height: 0, zIndex: -1 }); });
    ground.css = { position: "absolute" };
    Site.onTheme(function (theme) {
        const color = theme.isLight ? CARD_LOOKS.light.ground : CARD_LOOKS.dark.ground;
        ground.css = { background: "linear-gradient(to bottom, " + color + " calc(100% - " + GROUND_FADE + "px), " + theme.ground + ")" };
    });
    // WHY measured: the first words are higher on a narrow window and in another language
    section.onResize(function () {
        const top = section.elem.getBoundingClientRect().top;
        ground.height = why.elem.getBoundingClientRect().top - top + GROUND_FADE - GROUND_LEAD;
    });
};
