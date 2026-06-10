const api = "http://192.168.229.135:5000";

function search() {
    const keyword = document.getElementById("keyword").value;
    const qtype = document.getElementById("qtype").value;
    const level = document.getElementById("level").value;

    let url = `${api}/search?`;
    if (keyword) url += `keyword=${keyword}&`;
    if (qtype) url += `qtype=${qtype}&`;
    if (level) url += `level=${level}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            const div = document.getElementById("results");
            div.innerHTML = "";
            data.results.forEach(r => {
                div.innerHTML += `
                <div class="card">
                  <b>Q:</b> ${r.question}<br>
                  <b>A:</b> ${r.answer}<br>
                  <b>Type:</b> ${r.qtype} |
                  <b>Level:</b> ${r.level}
                </div>
                `;
            });
        });
}

function cluster() {
    const qtype = document.getElementById("qtype").value;
    const level = document.getElementById("level").value;

    let url = `${api}/cluster?`;
    if (qtype) url += `qtype=${qtype}&`;
    if (level) url += `level=${level}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            const ctx = document.getElementById("chart").getContext("2d");
            new Chart(ctx, {
                type: "bar",
                data: {
                    labels: Object.keys(data),
                    datasets: [{
                        label: "数量",
                        data: Object.values(data)
                    }]
                }
            });
        });
}
