function addSample() {

    const sample_id = document.getElementById("sample_id").value;
    const organism = document.getElementById("organism").value;
    const collection_date =
        document.getElementById("collection_date").value;

    fetch("/add-sample", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            sample_id,
            organism,
            collection_date
        })

    })
    .then(res => res.json())
    .then(data => {

        document.getElementById("msg").innerText =
            data.message;
    });
}


function loadSamples() {

    fetch("/samples")
    .then(res => res.json())
    .then(data => {

        const sampleList =
            document.getElementById("sampleList");

        sampleList.innerHTML = "";

        data.forEach(sample => {

            const li = document.createElement("li");

            li.textContent =
                `Sample ID: ${sample.sample_id} | Organism: ${sample.organism} | Collection Date: ${sample.collection_date}`;

            sampleList.appendChild(li);
        });
    });
}