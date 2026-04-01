fetch("recipes.json")
    .then(res => res.json())
    .then(data => {
        data.sort((a,b) => new Date(b.date) - new Date(a.date));
        
        const recientes =  data.slice(0, 5);

        const lista = document.getElementById("recientes");

        recientes.forEach(r => {
            const li = document.createElement("li");
            li.innerHTML = `<a href="recipes.html?id=${r.slug}">
            ${r.name}
            </a>`;
            lista.appendChild(li);
        });
    });
