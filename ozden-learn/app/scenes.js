/* Bismillah */

/*

scenes.js - the demo of the website of Ozden Learn v0.1

THE SCENES OF THE DEMO: the window of the app opens in the theme of ?theme= and, with ?scene=, at one of the places the
tabs over the demo name (DEMO.scenes of js/sections.js). It is loaded right after backend.js: nothing of the app is
changed.
- NOTHING IS KEPT: what the app reads and writes (Backend) is a value in this page. WHY: a scene must open as it is told
  here, not as the last one was left, and a visitor's browser is not written into.
- setDemoTheme(name): the open window in another theme (the round buttons of the site), as the settings of the app do it:
  the code stays.
- When the scene is open, its page has run and its letters are there, the frame of the site gets the event "demo-ready"
  (only then the site shows it), and <html data-scene> says "open".
- The names of the app it uses (ui/): Backend, app.isReady, draw, Progress.get, Progress.set, the form of the kept
  progress, OzdenLessons.<key>.steps and their solution(). tools/make-site.sh stops when one of them is not in the app
  any more.
- A scene that does not open leaves the demo at the first screen of the app, with a warning in the console.

Started Date: December 2026
Webpage: https://bug7a.github.io/ozden-learn/

Copyright 2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

// WHY one name with everything in it: the page of the app is one page of plain scripts, its global names are taken
const DemoScenes = {
    GROUNDS: { minimal: "#FFFFFF", minimalDark: "#1A1A19" },
    READY_MS: 50, // the window is asked this often whether it is ready
    READY_TRIES: 200,
    FONTS: ["opensans", "opensans-bold"],
    RIGHT_PLACE: "left: 325", // the second die of the lesson, and where the scene puts it
    WRONG_PLACE: "left: 300",
};

DemoScenes.address = new URLSearchParams(location.search);
DemoScenes.language = (DemoScenes.address.get("lang") == "tr") ? "tr" : "en";
DemoScenes.isOpen = false;

// *** THE SCENES: what the app finds as its kept progress

DemoScenes.say = function (english, turkish) {
    return (DemoScenes.language == "tr") ? turkish : english;
};

// The code a lesson has at the end of a step (the last one: -1)
DemoScenes.codeOf = function (key, stepIndex) {
    return OzdenLessons[key].steps.at(stepIndex).solution(DemoScenes.say);
};

DemoScenes.finished = function (key) {
    const count = OzdenLessons[key].steps.length;
    return { step: count, done: count, hints: 0, code: DemoScenes.codeOf(key, -1) };
};

DemoScenes.SCENES = {
    // The second die is not in its place yet: the number can be dragged there
    lesson: function () {
        const code = DemoScenes.codeOf("dice", 2).replace(DemoScenes.RIGHT_PLACE, DemoScenes.WRONG_PLACE);
        return { openProject: "dice", projects: { dice: { step: 2, done: 2, hints: 0, code: code } } };
    },
    game: function () {
        return { openProject: "snake", projects: { snake: DemoScenes.finished("snake") } };
    },
    // No open project: the app shows its projects
    projects: function () {
        const code = DemoScenes.codeOf("dice", 1);
        const projects = { dice: { step: 2, done: 2, hints: 0, code: code } };
        ["hello", "table", "calculator"].forEach(function (key) { projects[key] = DemoScenes.finished(key); });
        return { openProject: "", projects: projects };
    },
    own: function () {
        const code = DemoScenes.codeOf("dice", -1).replace("whitesmoke", "honeydew");
        const name = DemoScenes.say("My dice game", "Zar oyunum");
        return { openProject: "own:demo", own: { demo: { name: name, code: code, changedAt: Date.now() } } };
    },
};

// *** WHAT THE APP KEEPS: a value in this page

DemoScenes.useMemory = function (progress) {
    const pictures = new Map();
    let kept = JSON.stringify(progress);
    Object.assign(Backend, {
        readProgress: async function () { return kept; },
        writeProgress: async function (text) { kept = text; },
        pictureNames: async function () { return [...pictures.keys()].sort(); },
        readPicture: async function (name) { return pictures.get(name) || ""; },
        writePicture: async function (name, data) { pictures.set(name, data); },
        removePicture: async function (name) { pictures.delete(name); },
        pictureAddress: function (name) { return pictures.get(name); },
        onOtherTab: function () {}, // the web version in another tab has nothing to do with the demo
        hasWindowButtons: true, // the demo shows the window of the desktop app
    });
};

// *** THE KEYBOARD: it stays in the site until its visitor clicks the demo (its frame is inert until then)
// WHY: the app puts the caret into the code when a lesson opens, and the Tab key of the site would write into it

DemoScenes.focus = HTMLElement.prototype.focus;
HTMLElement.prototype.focus = function (options) {
    if (window.frameElement && window.frameElement.inert) return;
    DemoScenes.focus.call(this, options);
};

// *** THE THEME

DemoScenes.findTheme = function (name) {
    return DemoScenes.GROUNDS[name] ? name : "minimal";
};

// The page has the ground of the theme while the scene is made ready
DemoScenes.paintGround = function () {
    document.documentElement.style.backgroundColor = DemoScenes.GROUNDS[DemoScenes.theme];
};

DemoScenes.applyTheme = function () {
    if (Progress.get("theme") == DemoScenes.theme) return;
    Progress.set({ theme: DemoScenes.theme });
    draw();
};

// WHY on window: the site calls it from its own page. Before the scene is open it is only noted (DemoScenes.open)
window.setDemoTheme = async function (name) {
    DemoScenes.theme = DemoScenes.findTheme(name);
    DemoScenes.paintGround();
    if (DemoScenes.isOpen) DemoScenes.applyTheme();
};

// *** THE START

// The window is drawn and the page of the code in it has run
DemoScenes.waitForApp = function () {
    let hasRun = false;
    window.addEventListener("message", function (event) {
        if (event.data && event.data.ozdenLearn == "ran") hasRun = true;
    });
    return new Promise(function (resolve, reject) {
        let tries = 0;
        const timer = setInterval(function () {
            tries++;
            const isReady = (typeof app == "object" && app.isReady && hasRun);
            if (!isReady && tries < DemoScenes.READY_TRIES) return;
            clearInterval(timer);
            if (isReady) resolve();
            else reject(Error("the window of the app did not get ready"));
        }, DemoScenes.READY_MS);
    });
};

// WHY: a window that is shown before its fonts are read has no letters for a moment
DemoScenes.waitForFonts = function () {
    return Promise.all(DemoScenes.FONTS.map(function (name) { return document.fonts.load("16px " + name); }));
};

// WHY hidden with opacity: a view that is not displayed could not be measured. WHY the body: on <html> it would hide the
// ground of the page too, and leave white.
DemoScenes.open = async function () {
    const root = document.documentElement;
    basic.addCss("demo-scene", 'html[data-scene="waiting"] body { opacity: 0; }');
    DemoScenes.paintGround();
    root.dataset.scene = "waiting";
    try {
        await DemoScenes.waitForApp();
        DemoScenes.isOpen = true;
        DemoScenes.applyTheme(); // another one may be chosen since the scene was asked for
        await DemoScenes.waitForFonts();
    } catch (error) {
        console.warn("The demo:", error);
    }
    root.dataset.scene = "open";
    if (window.frameElement) window.frameElement.dispatchEvent(new Event("demo-ready"));
};

DemoScenes.start = function () {
    const scene = DemoScenes.SCENES[DemoScenes.address.get("scene")] || DemoScenes.SCENES.lesson;
    DemoScenes.theme = DemoScenes.findTheme(DemoScenes.address.get("theme"));
    const settings = { form: 1, language: DemoScenes.language, theme: DemoScenes.theme, textSize: "window", hasStarted: true };
    DemoScenes.useMemory(Object.assign(settings, scene()));
    DemoScenes.open();
};

DemoScenes.start();
