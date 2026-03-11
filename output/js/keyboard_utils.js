class KeyboardUtils {
    constructor() {
        this._down = new Set();
        this._queues = [];
        this._states = [];
        this._comboCache = new Map();
        this._eventTick = 0;
    }
    /* ==========================
    EVENT FEED
    ========================== */
    keyDown(e) {
        if (e.isComposing || e.repeat) return;
        const code = this.normalizeDownKeys([e.code])[0];
        this._down.add(code);
        this._eventTick++;
        this._process(code);
    }
    keyUp(e) {
        const code = this.normalizeDownKeys([e.code])[0];
        this._down.delete(code);
        for (let i = 0; i < this._states.length; i++) {
            const state = this._states[i];
            const queue = this._queues[i];
            const prevStep = queue.steps[state.index - 1];
            if (prevStep && state.waitingRelease && prevStep.every(k => !this._down.has(k))) {
                state.waitingRelease = false;
            }
        }
    }
    reset() {
        this._down.clear();
        this._states.forEach(s => {
            s.index = 0;
            s.locked = false;
        });
    }
    /* ==========================
STATE QUERIES
========================== */
    isDown(code) {
        return this._down.has(code);
    }
    isUp(code) {
        return !this._down.has(code);
    }
    getAllDown() {
        return [...this._down];
    }
    /* ==========================
    COMBO REGISTRATION
    ========================== */
    combo(steps) {
        const idx = this._queues.length;
        this._queues.push({
            steps: steps.map(s => this.normalizeKeyNameCombo(s))
        });
        // this._states.push({ index: 0, locked: false });
        this._states.push({ index: 0, waitingRelease: false, fired: false });
        return idx;
    }
    watchCombo(keys) {
        const sig = JSON.stringify(keys);
        let idx = this._comboCache.get(sig);
        if (idx === undefined) {
            idx = this.combo(Array.isArray(keys[0]) ? keys : [keys]);
            this._comboCache.set(sig, idx);
        }
        return this.watchTrigger(idx);
    }
    watchTrigger(index) {
        const s = this._states[index];
        return s.fired === true;
    }
    /* ==========================
    CORE ENGINE
    ========================== */
    _process(key) {
        for (let i = 0; i < this._queues.length; i++) {
            const queue = this._queues[i];
            const state = this._states[i];
            state.fired = false;
            const step = queue.steps[state.index];
            const prevStep = queue.steps[state.index - 1];
            if (!step) continue;
            // If waiting for release, any key outside previous step resets
            if (state.waitingRelease && prevStep && !prevStep.includes(key)) {
                state.index = 0;
                state.waitingRelease = false;
                continue;
            }
            // If key is not in current step and we're not waiting release, reset
            if (!step.includes(key) && !state.waitingRelease) {
                state.index = 0;
                continue;
            }
            // Check exact match: all step keys down AND no extra keys
            const allKeysDown = step.every(k => this._down.has(k));
            const noExtraKeys = this._down.size === step.length;
            if (!(allKeysDown && noExtraKeys)) continue;
            // Step matched
            state.index++;
            state.waitingRelease = true;
            // Sequence complete
            if (state.index === queue.steps.length) {
                const lastStep = queue.steps[queue.steps.length - 1];
                if (lastStep.every(k => this._down.has(k)) && this._down.size === lastStep.length) {
                    state.index = 0;
                    state.locked = true;
                    state.fired = true;
                } else {
                    state.index = 0;
                }
            }
        }
    }
    /* ==========================
    NORMALIZATION
    ========================== */
    normalizeDownKeys(downKeys) {
        return downKeys.map(k => {
            if (k === "ControlLeft" || k === "ControlRight") return "Control";
            if (k === "ShiftLeft" || k === "ShiftRight") return "Shift";
            if (k === "AltLeft" || k === "AltRight") return "Alt";
            if (k === "MetaLeft" || k === "MetaRight") return "Meta";
            return k;
        });
    }
    normalizeKeyNameCombo(keys) {
        if (!Array.isArray(keys)) keys = [keys];
        const ALIAS = {
            ctrl: "Control",
            control: "Control",
            ctrl_key: "Control",
            ctl: "Control",
            shift: "Shift",
            shift_key: "Shift",
            alt: "Alt",
            alt_key: "Alt",
            option: "Alt",
            cmd: "Meta",
            command: "Meta",
            meta: "Meta",
            win: "Meta",
            windows: "Meta",
            super: "Meta",
            super_key: "Meta",
            space: "Space",
            space_key: "Space",
            enter: "Enter",
            return: "Enter",
            tab: "Tab",
            esc: "Escape",
            escape: "Escape",
            backspace: "Backspace",
            delete: "Delete",
            arrow_up: "ArrowUp",
            arrow_down: "ArrowDown",
            arrow_left: "ArrowLeft",
            arrow_right: "ArrowRight"
        };
        const normalize = k => {
            if (typeof k !== "string") return k;
            const lower = k.toLowerCase();
            // alias mapping
            if (ALIAS[lower]) return ALIAS[lower];
            // left/right physical modifiers
            if (lower === "controlleft" || lower === "controlright") return "Control";
            if (lower === "shiftleft" || lower === "shiftright") return "Shift";
            if (lower === "altleft" || lower === "altright") return "Alt";
            if (lower === "metaleft" || lower === "metaright") return "Meta";
            // letters
            if (/^[a-z]$/.test(lower)) return "Key" + lower.toUpperCase();
            // digits
            if (/^[0-9]$/.test(lower)) return "Digit" + lower;
            // function keys
            if (/^f([1-9]|1[0-9]|2[0-4])$/.test(lower)) return lower.toUpperCase();
            return k;
        };
        // sequence form: [[ctrl,a],[ctrl,a]]
        if (Array.isArray(keys[0])) {
            return keys.map(step => step.map(normalize));
        }
        // single combo: [ctrl,a]
        return keys.map(normalize);
    }
    isKey(e, type) {
        if (!e || typeof e.key !== "string") return false;
        const k = e.key;
        switch (type) {
            case "alphabetic":
                return k.length === 1 && /[a-z]/i.test(k);
            case "numeric":
                return k.length === 1 && /[0-9]/.test(k);
            case "alpha_numeric":
                return k.length === 1 && /[a-z0-9]/i.test(k);
            case "symbol":
                // printable but not alphanumeric
                return k.length === 1 && !/[a-z0-9\s]/i.test(k);
            case "whitespace":
                return k === " " || k === "Spacebar";
            case "enter":
                return k === "Enter";
            case "tab":
                return k === "Tab";
            case "escape":
                return k === "Escape";
            case "backspace":
                return k === "Backspace";
            case "delete":
                return k === "Delete";
        }
        return false;
    }
}