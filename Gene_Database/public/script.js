function loadGenes() {

    fetch("http://localhost:3000/genes")
        .then(response => response.json())
        .then(data => {

            const result = document.getElementById("result");

            result.innerHTML = "";

            data.forEach(gene => {

                const p = document.createElement("p");

                p.textContent =
                    `${gene.gene_name} : ${gene.sequence}`;

                result.appendChild(p);
            });

        })
        .catch(error => {
            console.log(error);
        });

}