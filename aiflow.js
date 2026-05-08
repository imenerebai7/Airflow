let mouseX = 0, mouseY = 0;

window.onload = () => {

    /***********************
     * COMMON HELPERS
    ***********************/
    function pos(e, c) {
        const r = c.getBoundingClientRect();
        return {
            x: (e.clientX - r.left) * (c.width / r.width),
            y: (e.clientY - r.top) * (c.height / r.height)
        };
    }

    function hit(nodes, p) {
        return nodes.find(n =>
            Math.hypot(n.x - p.x, n.y - p.y) < 25
        );
    }

    function dist(a, b) {
        return Math.hypot(b.x - a.x, b.y - a.y);
    }

    function resize(c) {
        const r = c.getBoundingClientRect();
        c.width = r.width;
        c.height = r.height;
    }

    /***********************
     * STEP 1 (INT)
    ***********************/
    const canvas1 = document.getElementById("game-canvas");
    const ctx1 = canvas1.getContext("2d");
    const feedback1 = document.getElementById("feedback1");

    resize(canvas1);

    const S1 = ["I", "N", "T"];
    const R1 = 200;

    const nodes1 = [
        { id: 'I', x: 80, y: 300 },
        { id: 'N', x: 160, y: 140 },
        { id: 'T', x: 280, y: 220 },
        { id: 'R', x: 240, y: 60 },
        { id: 'K', x: 260, y: 140 }
    ];

    let cur1 = [], drag1 = false, hint1 = null;

    function draw1() {
        ctx1.clearRect(0, 0, canvas1.width, canvas1.height);

        if (cur1.length) {
            ctx1.beginPath();
            ctx1.strokeStyle = "#39ff14";
            ctx1.lineWidth = 6;

            ctx1.moveTo(cur1[0].x, cur1[0].y);
            for (let i = 1; i < cur1.length; i++)
                ctx1.lineTo(cur1[i].x, cur1[i].y);

            ctx1.lineTo(mouseX, mouseY);
            ctx1.stroke();
        }

        for (let n of nodes1) {
            ctx1.beginPath();
            ctx1.arc(n.x, n.y, 25, 0, Math.PI * 2);

            ctx1.fillStyle =
                hint1?.id === n.id ? "orange"
                    : cur1.includes(n) ? "#39ff14"
                        : "#222";

            ctx1.fill();

            ctx1.fillStyle = "white";
            ctx1.textAlign = "center";
            ctx1.textBaseline = "middle";
            ctx1.fillText(n.id, n.x, n.y);
        }
    }

    function isValid1(f, t) {
        return {
            I: ["N"],
            N: ["T"],
            T: []
        }[f.id]?.includes(t.id);
    }

    canvas1.onmousedown = (e) => {
        const n = hit(nodes1, pos(e, canvas1));
        if (!n) return;

        cur1 = [n];
        drag1 = true;
    };

    canvas1.onmousemove = (e) => {
        if (!drag1) return;

        const p = pos(e, canvas1);
        mouseX = p.x; mouseY = p.y;

        const last = cur1[cur1.length - 1];
        const hover = hit(nodes1, p);

        hint1 = null;

        if (hover && !cur1.includes(hover)) {
            if (!isValid1(last, hover)) {
                hint1 = hover;
            } else if (dist(last, hover) < R1) {
                cur1.push(hover);
            }
        }

        draw1();
    };

    canvas1.onmouseup = () => {
        drag1 = false;

        const word = cur1.map(n => n.id).join("");

        if (word === "INT") {
            feedback1.innerText = "✔ STEP 1 OK";
            document.getElementById("step2").classList.remove("locked");
            init2();
        } else {
            feedback1.innerText = "❌ retry";
            cur1 = [];
        }

        draw1();
    };

    draw1();

    /***********************
     * STEP 2 (ELLIG)
    ***********************/
    function init2() {

        const S2 = ["E", "L", "L", "I", "G"];
        const RADIUS2 = 160;

        const canvas2 = document.getElementById("canvas-h2");
        const ctx2 = canvas2.getContext("2d");
        const feedback2 = document.getElementById("feedback2");

        resize(canvas2);

        let cur2 = [];
        let drag2 = false;
        let hint2 = null;

        const nodes2 = [
            { id: 'E', x: 80, y: 100 },
            { id: 'L', x: 200, y: 80 },
            { id: 'L', x: 120, y: 220 },
            { id: 'I', x: 260, y: 200 },
            { id: 'G', x: 160, y: 340 },

            { id: 'X', x: 320, y: 100 },
            { id: 'Z', x: 320, y: 320 }
        ];

        function pos(e) {
            const r = canvas2.getBoundingClientRect();
            return {
                x: (e.clientX - r.left) * (canvas2.width / r.width),
                y: (e.clientY - r.top) * (canvas2.height / r.height)
            };
        }

        function hit(p) {
            return nodes2.find(n =>
                Math.hypot(n.x - p.x, n.y - p.y) < 25
            );
        }

        function dist(a, b) {
            return Math.hypot(b.x - a.x, b.y - a.y);
        }

        function draw2() {
            ctx2.clearRect(0, 0, canvas2.width, canvas2.height);

            if (cur2.length) {
                ctx2.beginPath();
                ctx2.strokeStyle = "#00d4ff";
                ctx2.lineWidth = 6;

                ctx2.moveTo(cur2[0].x, cur2[0].y);
                for (let i = 1; i < cur2.length; i++)
                    ctx2.lineTo(cur2[i].x, cur2[i].y);

                ctx2.lineTo(mouseX, mouseY);
                ctx2.stroke();
            }

            for (let n of nodes2) {
                ctx2.beginPath();
                ctx2.arc(n.x, n.y, 25, 0, Math.PI * 2);

                ctx2.fillStyle =
                    hint2 === n ? "orange"
                        : cur2.includes(n) ? "#00d4ff"
                            : "#222";

                ctx2.fill();

                ctx2.fillStyle = "white";
                ctx2.textAlign = "center";
                ctx2.textBaseline = "middle";
                ctx2.fillText(n.id, n.x, n.y);
            }
        }

        canvas2.addEventListener("mousedown", (e) => {
            const p = pos(e);
            const n = hit(p);
            if (!n) return;

            cur2 = [n];
            drag2 = true;
            feedback2.innerText = `Start: ${n.id}`;
        });

        canvas2.addEventListener("mousemove", (e) => {
            if (!drag2) return;

            const p = pos(e);
            mouseX = p.x;
            mouseY = p.y;

            const last = cur2[cur2.length - 1];
            const hover = hit(p);

            hint2 = null;
            if (!hover) return draw2();

            const expected = S2[cur2.length];
            const d = dist(last, hover);

            // ❌ wrong
            if (hover.id !== expected && d < RADIUS2) {
                hint2 = hover;
            }

            // ✅ correct
            if (
                hover.id === expected &&
                d < RADIUS2 &&
                !cur2.includes(hover)
            ) {
                cur2.push(hover);
                feedback2.innerText = `✔ ${last.id} → ${hover.id}`;
            }

            draw2();
        });

        canvas2.addEventListener("mouseup", () => {
            drag2 = false;

            const word = cur2.map(n => n.id).join("");

            if (word === "ELLIG") {
                feedback2.innerText = "🎉 STEP 2 OK";
                document.getElementById("step3").classList.remove("locked");
                init3();
            } else {
                feedback2.innerText = "❌ retry";
                cur2 = [];
            }

            draw2();
        });

        draw2();
    }
    /***********************
     * STEP 3 - ENCE
    ***********************/
    function init3() {

        const S3 = ["E", "N", "C", "E"];
        const RADIUS3 = 160;

        const canvas3 = document.getElementById("canvas-s3");
        const ctx3 = canvas3.getContext("2d");
        const feedback3 = document.getElementById("feedback3");

        resize(canvas3);

        let cur3 = [];
        let drag3 = false;
        let hint3 = null;

        const nodes3 = [
            { id: 'E', x: 100, y: 120 },
            { id: 'N', x: 220, y: 100 },
            { id: 'C', x: 260, y: 220 },
            { id: 'E', x: 300, y: 320 },

            { id: 'X', x: 120, y: 260 },
            { id: 'Y', x: 320, y: 160 }
        ];

        function pos(e) {
            const r = canvas3.getBoundingClientRect();
            return {
                x: (e.clientX - r.left) * (canvas3.width / r.width),
                y: (e.clientY - r.top) * (canvas3.height / r.height)
            };
        }

        function hit(p) {
            return nodes3.find(n =>
                Math.hypot(n.x - p.x, n.y - p.y) < 25
            );
        }

        function dist(a, b) {
            return Math.hypot(b.x - a.x, b.y - a.y);
        }

        function draw3() {
            ctx3.clearRect(0, 0, canvas3.width, canvas3.height);

            if (cur3.length) {
                ctx3.beginPath();
                ctx3.strokeStyle = "#bc13fe";
                ctx3.lineWidth = 6;

                ctx3.moveTo(cur3[0].x, cur3[0].y);
                for (let i = 1; i < cur3.length; i++)
                    ctx3.lineTo(cur3[i].x, cur3[i].y);

                ctx3.lineTo(mouseX, mouseY);
                ctx3.stroke();
            }

            for (let n of nodes3) {
                ctx3.beginPath();
                ctx3.arc(n.x, n.y, 25, 0, Math.PI * 2);

                ctx3.fillStyle =
                    hint3 === n ? "orange"
                        : cur3.includes(n) ? "#bc13fe"
                            : "#222";

                ctx3.fill();

                ctx3.fillStyle = "white";
                ctx3.textAlign = "center";
                ctx3.textBaseline = "middle";
                ctx3.fillText(n.id, n.x, n.y);
            }
        }

        canvas3.addEventListener("mousedown", (e) => {
            const p = pos(e);
            const n = hit(p);
            if (!n) return;

            cur3 = [n];
            drag3 = true;
            feedback3.innerText = `Start: ${n.id}`;
        });

        canvas3.addEventListener("mousemove", (e) => {
            if (!drag3) return;

            const p = pos(e);
            mouseX = p.x;
            mouseY = p.y;

            const last = cur3[cur3.length - 1];
            const hover = hit(p);

            hint3 = null;
            if (!hover) return draw3();

            const expected = S3[cur3.length];
            const d = dist(last, hover);

            if (hover.id !== expected && d < RADIUS3) {
                hint3 = hover;
            }

            if (
                hover.id === expected &&
                d < RADIUS3 &&
                !cur3.includes(hover)
            ) {
                cur3.push(hover);
                feedback3.innerText = `✔ ${last.id} → ${hover.id}`;
            }

            draw3();
        });

        canvas3.addEventListener("mouseup", () => {
            drag3 = false;

            const word = cur3.map(n => n.id).join("");

            if (word === "ENCE") {
                feedback3.innerText = "🎉 GAME COMPLETE";
            } else {
                feedback3.innerText = "❌ retry";
                cur3 = [];
            }

            draw3();
        });

        draw3();
    }
}