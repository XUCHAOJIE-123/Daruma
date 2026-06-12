// Reference : 
// https://www.openprocessing.org/sketch/1108314

const PALETTE = "f2dc5d-f2a359-db9065-a4031f-240b36-754f44";
let palette;

let noiseGra;

let seed;

function setup() {
	const size = min(windowWidth, windowHeight);
	createCanvas(size, size);
	rectMode(CENTER);
	noStroke();
	//noLoop();
	
	palette = PALETTE.split("-");
	for (let i = 0; i < palette.length; i++) {
		palette[i] = color("#" + palette[i]);
	}
	
	noiseGra = createGraphics(width, height);
	noiseGra.loadPixels();
	for (let x = 0; x <= width; x++) {
		for (let y = 0; y <= height; y++) {
			noiseGra.set(x, y, color(255, noise(x/10,y/10,x*y/50)*random([0,20,50])))
		}
	}
	noiseGra.updatePixels();
	
	seed = random(10000);
}


function draw() {
	randomSeed(seed);
	background("#C04A42");
	drawHorizontal();
	image(noiseGra, 0, 0);
}


function daruma(x, y, w, h) {
	// param ---------------------------------------
	const faceW = w * random(0.5, 0.9);
	const faceH = h * random(0.4, 0.6);
	const faceY = h * random(0.6, 0.75);
	
	const cornerTop = random(0.4, 0.5);
	const cornerBottom = random(0.2, 0.3);
	
	const eyeSize = faceW * random(0.1, 0.5);
	const eyeSpan = eyeSize * random(1.0, 2.0);
	const eyeRate = random(0.4, 0.8);
	
	const browW = faceW * random(0.3, 0.5);
	const browH = faceH * random(0.1, 0.3);
	const browSpan = browW * random(1.0, 2.0);
	
	const mustacheW =  faceW * random(0.3, 0.5);
	const mustacheH = faceH * random(0.1, 0.3);
	const mustacheSpan = mustacheW * random(1.0, 2.0);
	
	const ellipseW = w * random(0.1, 0.2);
	const ellipseH = (faceY - faceH * 0.5) * random(0.5, 0.8);
	const ellipseSpan = w * random(0.2, 0.4);
	const ellipseRate = random(0.5, 0.9);
	
	const cols = shuffle(palette);
	
	// display ---------------------------------------
	push();
	translate(x, y);
	rotate(PI * 0.1 * sin(frameCount * TAU / 240 + noise(x, y) * TWO_PI));
	
	// body
	fill(cols[0]);
	rect(0, - h * 0.5, w, h, cornerTop * w, cornerTop * w, cornerBottom * w, cornerBottom * w);
	
	// face
	fill(cols[1]);
	rect(0, - faceY, faceW, faceH, cornerTop * faceW, cornerTop * faceW, cornerBottom * faceW, cornerBottom * faceW);
	
	// eye
	fill(230);
	circle(eyeSpan * 0.5, - faceY, eyeSize);
	circle(- eyeSpan * 0.5, - faceY, eyeSize);
	fill(20);
	circle(eyeSpan * 0.5, - faceY, eyeSize * eyeRate);
	circle(- eyeSpan * 0.5, - faceY, eyeSize * eyeRate);
	
	// brow & mastache
	fill(cols[2]);
	rect(browSpan * 0.5, - faceY - (eyeSize + browH) * 0.6, browW, browH, browH, browH, browH, 0);
	rect(- browSpan * 0.5, - faceY - (eyeSize + browH) * 0.6, browW, browH, browH, browH, 0, browH);
	rect(mustacheSpan * 0.5, - faceY + (eyeSize + mustacheH) * 0.6, mustacheW, mustacheH, mustacheH, mustacheH, 0, mustacheH);
	rect(- mustacheSpan * 0.5, - faceY + (eyeSize + mustacheH) * 0.6, mustacheW, mustacheH, mustacheH, mustacheH, mustacheH, 0);
	
	// ellipse
	fill(cols[3]);
	ellipse(0, - (faceY - faceH * 0.5) * 0.5, ellipseW, ellipseH);
	ellipse(ellipseSpan, - (faceY - faceH * 0.5) * 0.5, ellipseW, ellipseH * ellipseRate);
	ellipse(- ellipseSpan, - (faceY - faceH * 0.5) * 0.5, ellipseW, ellipseH * ellipseRate);
	
	pop();
}


function drawHorizontal() {
	for (let y = - 0.1 * height;  y < height * 1.2; y += 0.15 * height) {
		let x = random(-0.2, 0.1) * width;
		while (x < width * 1.2) {
			const w = random(0.1, 0.15) * width;
			const h = random(0.12, 0.25) * height;
			daruma(x, y, w , h);
			x += w * random(1.2, 1.6);
		}
	}
}