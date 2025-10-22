const Focused = (function () {
	let self = {};

	let focusables;
	let focusedId = null;
	let getFocusables = () => [];
	let focusables_need_update = true;

	function updateFocus (id) {
		if (focusedId !== null && focusables.has(focusedId)) {
			const elem = focusables.get(focusedId);
			setNodeClass(elem, 'focused', false);
		}
		if (focusables.has(id)) {
			const elem = focusables.get(id);
			setNodeClass(elem, 'focused', true);
			focusedId = id;
		}
	}

	function ensureUpToDate () {
		if (focusables_need_update) {
			focusables = getFocusables();
			focusables_need_update = false;
		}
	}

	self.get = function () {
		return focusedId;
	}

	self.set = function (id) {
		ensureUpToDate();
		updateFocus(id);
	}

	self.findNext = function () {
		ensureUpToDate();
		let returnNext = false;
		for (const [id, elem] of focusables) {
			if (focusedId === null) {
				return id;
			}
			if (returnNext) {
				return id;
			}
			if (id === focusedId) {
				returnNext = true;
			}
		}
		return null;
	};

	self.findPrevious = function () {
		ensureUpToDate();
		let previous = null;
		for (const [id, elem] of focusables) {
			if (id === focusedId) {
				return previous;
			}
			previous = id;
		}
		return previous;
	};

	self.remove = function (id) {
		let elem = focusables.get(id);
		if (elem != null) {
			setNodeClass(elem, 'focused', false);
		}
		if (focusedId == id) {
			focusedId = null;
		}
	}

	self.removeFocusable = function (id) {
		let elem = focusables[id];
		if (elem != null) {
			focusables.delete(id);
			setNodeClass(elem, 'focused', false);
			focusables_need_update = true;
		}
		if (focusedId == id) {
			focusedId = null;
		}
	}

	self.requireUpdate = function () {
		focusables_need_update = true;
	}

	self.print = function () {
		const id = self.get();

		console.log(id);
	}

	self.clear = function () {
		focusedId = null;
	}

	self.init = function (callback) {
		if (callback != null) {
			getFocusables = callback;
		}

		focusables = getFocusables();
	}

	return self;
})();
