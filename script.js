// 兩個數值，範圍 0～100
let food = 80;
let mood = 80;

// 之後換成自己的圖：'<img src="圖片網址">'
const pictures = {
	happy:
		'<img src="https://raw.githubusercontent.com/uquzzz109/rabbit/main/happyrabbit.png">',
	hungry:
		'<img src="https://raw.githubusercontent.com/uquzzz109/rabbit/main/hungryrabbit.png">',
	angry:
		'<img src="https://raw.githubusercontent.com/uquzzz109/rabbit/main/angryrabbit.png">'
};

// 依照數值更新畫面
function update() {
	let state = "happy";
	let text = "今天好開心！";
	if (food < 40) {
		state = "hungry";
		text = "肚子好餓……";
	} else if (mood < 40) {
		state = "angry";
		text = "都不陪我玩！";
	}
	document.getElementById("pet").innerHTML = pictures[state];
	document.getElementById("message").textContent = text;
	document.getElementById("foodBar").value = food;
	document.getElementById("moodBar").value = mood;
}

document.getElementById("feedBtn").addEventListener("click", function () {
	food = Math.min(food + 20, 100); // 最多 100
	update();
});

document.getElementById("playBtn").addEventListener("click", function () {
	mood = Math.min(mood + 20, 100);
	update();
});

// 每 1 秒下降一次
setInterval(function () {
	food = Math.max(food - 4, 0); // 最少 0
	mood = Math.max(mood - 3, 0);
	update();
}, 1000);

update();