
class Progress {
    constructor(progress, parent) {
        if (!(parent instanceof HTMLElement)) {
            throw new Error("переданый контейнер не HTML элемент");
        }

        this.validateProgress(progress);

        this.parent = parent;
        this.createEl();
        this.setProgress(progress);
    }

    validateProgress(progress) {
        if (!Number.isFinite(progress) || progress < 0 || progress > 100) {
            throw new Error("Прогресс должен быть числом от 0 до 100");
        }
    }

    setProgress(progress) {
        this.validateProgress(progress);

        this.element.style.setProperty("--angle", `${360 * progress / 100}deg`);
        this.progress = progress;
    }

    createEl() {
        const progressRound = document.createElement('div');
        progressRound.classList.add('round');
        this.element = progressRound;
        this.parent.appendChild(progressRound);
    }

    setAnimated(animated) {
        this.element.classList.toggle("round--animated", animated);
    }

    setHidden(hidden) {
        this.element.classList.toggle("round--hidden", hidden);
    }
}

const el = new Progress(25, document.querySelector('.parent'));

const checkboxAnimate = document.querySelector("#animate");
const checkboxHide = document.querySelector("#hide");
const inputVal = document.querySelector("#val");
inputVal.value = el.progress;

checkboxAnimate.addEventListener('change', () => {
    el.setAnimated(checkboxAnimate.checked);
});


checkboxHide.addEventListener('change', () => {
    el.setHidden(checkboxHide.checked);
});

inputVal.addEventListener("input", () => {

    const value = inputVal.value === "" ? 0 : inputVal.valueAsNumber;

    try {
        el.setProgress(value);
    } catch (e) {
        console.error(e);
        inputVal.value = el.progress;
    }
})