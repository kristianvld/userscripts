// ==UserScript==
// @name         Toggle Fullscreen Shortcut
// @namespace    https://github.com/kristianvld
// @version      1.0
// @description  Toggle page fullscreen with Ctrl+Shift+F.
// @author       kristianvld
// @match        http://*/*
// @match        https://*/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
	'use strict';

	document.addEventListener(
		'keydown',
		(event) => {
			if (event.repeat || event.key.toLowerCase() !== 'f' || !event.ctrlKey || !event.shiftKey || event.altKey || event.metaKey) {
				return;
			}

			event.preventDefault();
			event.stopPropagation();
			event.stopImmediatePropagation();

			if (document.fullscreenElement) {
				document.exitFullscreen();
			} else {
				document.documentElement.requestFullscreen();
			}
		},
		true,
	);
})();
