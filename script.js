const clockEl = document.getElementById("clock");
const choicesEl = document.getElementById("choices");
const logEl = document.getElementById("log");
const resetBtn = document.getElementById("reset-btn");
const coverScreen = document.getElementById("cover-screen");
const gameScreen = document.getElementById("game-screen");
const startBtn = document.getElementById("start-btn");

let hoursLeft = 24;
let historyLog = [];
let actions = [
	{ id: "genius", pitch: "Unlock limitless genius", cost: 4, outcome: "You memorized an entire menu, including the prices.", used: false },
	{ id: "charm", pitch: "Become irresistibly charming", cost: 2, outcome: "A stranger politely held the door for you.", used: false },
	{ id: "fortune", pitch: "Gain unimaginable wealth", cost: 6, outcome: "You found a coin in the laundry. It was a penny.", used: false },
	{ id: "fame", pitch: "Achieve eternal fame", cost: 4, outcome: "Someone liked your post. They were probably a bot.", used: false },
	{ id: "beauty", pitch: "Become the fairest in the land", cost: 2, outcome: "Your hair behaved for almost ten minutes.", used: false },
	{ id: "flight", pitch: "Soar among the clouds", cost: 6, outcome: "You got a window seat on a delayed flight.", used: false },
	{ id: "wisdom", pitch: "Know the answer to every question", cost: 4, outcome: "You remembered why you walked into the room. Once.", used: false },
];

function render() {
	document.body.classList.toggle("warning", hoursLeft <= 12 && hoursLeft > 6);
	document.body.classList.toggle("critical", hoursLeft <= 6);
	clockEl.textContent = `${hoursLeft} Hours Remaining`;
	choicesEl.innerHTML = "";

	actions.forEach((action) => {
		if (!action.used && action.cost <= hoursLeft) {
			const button = document.createElement("button");
			button.textContent = `${action.pitch} (-${action.cost} hrs)`;
			button.style.animationDelay = `${choicesEl.children.length * 35}ms`;
			button.onclick = () => chooseAction(action.id);
			choicesEl.appendChild(button);
		}
	});

	if (hoursLeft <= 0 || !choicesEl.querySelector("button")) {
		choicesEl.textContent = "Midnight has arrived. The clock is spent.";
	}

	logEl.innerHTML = "";
	historyLog.forEach((outcome, index) => {
		const entry = document.createElement("p");
		entry.textContent = outcome;
		if (index === historyLog.length - 1) entry.classList.add("is-new");
		logEl.appendChild(entry);
	});
}

function chooseAction(id) {
	const action = actions.find((item) => item.id === id);
	if (!action || action.used || action.cost > hoursLeft) return;

	hoursLeft -= action.cost;
	action.used = true;
	historyLog.push(action.outcome);
	render();
}

resetBtn.addEventListener("click", () => {
	hoursLeft = 24;
	historyLog = [];
	actions.forEach((action) => {
		action.used = false;
	});
	render();
});

startBtn.addEventListener("click", () => {
	coverScreen.classList.add("hidden");
	gameScreen.classList.remove("hidden");
	render();
});
