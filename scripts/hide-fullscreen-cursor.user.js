// ==UserScript==
// @name         Hide Fullscreen Cursor
// @namespace    https://github.com/kristianvld
// @version      1.0
// @description  Hide the cursor in fullscreen when pressing the Meta key, and show it again on mouse movement.
// @author       kristianvld
// @match        http://*/*
// @match        https://*/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
	'use strict';

	let cursorHidden = false;
	let cursorStyleSheet = null;

	document.addEventListener('keydown', (event) => {
		if (event.metaKey && document.fullscreenElement) {
			hideCursor();
		}
	});

	document.addEventListener('mousemove', showCursor);
	document.addEventListener('fullscreenchange', () => {
		if (!document.fullscreenElement) {
			showCursor();
		}
	});

	function hideCursor() {
		if (!cursorHidden) {
			cursorStyleSheet = document.createElement('style');
			cursorStyleSheet.textContent = '* { cursor: none !important; }';
			document.head.appendChild(cursorStyleSheet);
			cursorHidden = true;
		}
	}

	function showCursor() {
		if (cursorHidden) {
			cursorStyleSheet.remove();
			cursorStyleSheet = null;
			cursorHidden = false;
		}
	}
})();
