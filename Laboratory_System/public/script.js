async function addSample() {

    const sample = {
        sample_name: document.getElementById("sample_name").value,
        sample_type: document.getElementById("sample_type").value,
        collection_date: document.getElementById("collection_date").value,
        instrument_used: document.getElementById("instrument_used").value
    };

    const response = await fetch("/samples", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(sample)
    });

    const result = await response.json();

    alert(result.message);

    loadSamples();
}

async function loadSamples() {

    const response = await fetch("/samples");

    const data = await response.json();

    let output = "";

    data.forEach(sample => {

        output += `
        <p>
        ID: ${sample.sample_id}<br>
        Sample Name: ${sample.sample_name}<br>
        Sample Type: ${sample.sample_type}<br>
        Collection Date: ${sample.collection_date}<br>
        Instrument Used: ${sample.instrument_used}
        </p>
        <hr>
        `;
    });

    document.getElementById("output").innerHTML = output;
}

loadSamples();