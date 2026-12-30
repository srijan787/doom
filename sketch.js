
let record = {
    x: 0,
    y: 0,
    radius: 0,
    rotation: 0
};

function setup() {
    let canvas = createCanvas(windowWidth, windowHeight);
    canvas.parent("canvas-container");

    angleMode(RADIANS);

    updateRecordPosition();
}

function draw() {
    background("#101010");

    drawVinyl();

    record.rotation += 0.002;
}

function updateRecordPosition() {
    record.x = width * 0.65;
    record.y = height * 0.5;
    record.radius = min(height * 0.38, width * 0.25);
}


function drawVinyl() {

    push();

    translate(record.x, record.y);
    rotate(record.rotation);

    // 1. Main vinyl body
    noStroke();
    fill("#080808");
    circle(0, 0, record.radius * 2);

    // 2. Outer metallic edge
    noFill();
    stroke("#66605A");
    strokeWeight(2);
    circle(0, 0, record.radius * 2);

    // 3. Vinyl grooves
    for (
        let r = record.radius * 0.94;
        r > record.radius * 0.32;
        r -= 3
    ) {

        stroke(110, 110, 110, 25);
        strokeWeight(0.8);

        circle(0, 0, r * 2);
    }

    // 4. Subtle curved reflections
    noFill();

    stroke(180, 180, 180, 35);
    strokeWeight(2);

    arc(
        0, 0,
        record.radius * 1.75,
        record.radius * 1.75,
        -PI * 0.8,
        -PI * 0.2
    );

    stroke(255, 255, 255, 20);

    arc(
        0, 0,
        record.radius * 1.55,
        record.radius * 1.55,
        PI * 0.2,
        PI * 0.65
    );
    // Display track titles on the vinyl
    drawTrackTitles();

    // 5. Crimson centre label
    noStroke();
    fill("#722B32");
    circle(0, 0, record.radius * 0.62);

    // 6. Inner label detail
    fill("#A44B4B");
    circle(0, 0, record.radius * 0.43);

    // 7. Label typography
    fill("#E6D8C7");
    textAlign(CENTER, CENTER);
    textFont("Georgia");
    textStyle(BOLD);
    textSize(record.radius * 0.085);

    text("MF DOOM", 0, -record.radius * 0.045);

    textStyle(NORMAL);
    textSize(record.radius * 0.045);
    text("THE VILLAIN", 0, record.radius * 0.065);

    // 8. Centre spindle hole
    fill("#101010");
    circle(0, 0, 10);

    pop();
}


function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    updateRecordPosition();
}

function drawTrackTitles() {

    const ringRadii = [
        record.radius * 0.87,
        record.radius * 0.76,
        record.radius * 0.65,
        record.radius * 0.54
    ];

    const tracksPerRing = 3;

    doomTracks.forEach((track, index) => {

        let ringIndex = Math.floor(index / tracksPerRing);
        let slot = index % tracksPerRing;

        if (ringIndex >= ringRadii.length) return;

        let radius = ringRadii[ringIndex];

        let angle =
            -HALF_PI +
            slot * TWO_PI / tracksPerRing +
            ringIndex * 0.16;

        let x = cos(angle) * radius;
        let y = sin(angle) * radius;

        push();

        translate(x, y);

        let rotation = angle + HALF_PI;

        // Keep text readable on both sides
        if (rotation > HALF_PI && rotation < PI * 1.5) {
            rotation += PI;
        }

        rotate(rotation);

        noStroke();
        fill("#C7BFB3");

        textAlign(CENTER, CENTER);
        textFont("Georgia");
        textStyle(BOLD);

        textSize(constrain(record.radius * 0.035, 9, 13));

        text(track.title, 0, 0);

        pop();
    });
}
