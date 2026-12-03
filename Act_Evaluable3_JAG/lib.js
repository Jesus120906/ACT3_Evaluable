function ini_datos(){
    Atleta = [
        new Atleta("Juan", "Navarro Dominguez", "Sub-16", 15, "100 metros",  209, 32.4),
        new Atleta("Paco", "Nuñez Jimenez", "Sub-20", 19, "1.500 metros", 18, 30.30),
        new Atleta("Juan", "Navarro Dominguez", "Senior", 21, "400 metros", 106, 56.8)
    ]
}

function imprimir_tabla(atletas){
    const tabla_atletas = document.getElementById("cuerpo-tabla-atletas");
    vaciar_tabla();
    atletas.forEach(atleta => {
        const tr = document.createElement("tr");
            tabla_atletas.appendChild(tr);

        Object.values(atleta).forEach((dato,idx) => {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        });
    });
}

function vaciar_tabla(){
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    cuerpo_tabla.textContent = "";
}

function filtrar_atletas(atleta){
    // let atleta = window.prompt("Introduce la Categoría: ").values;

    if(atleta){
        atleta.toUpperCase();
        atleta.trim();

        let atletas_cate = atleta.filter(atleta => atletas.categoria.toUpperCase());
        imprimir_tabla(atletas_cate);

    }

}

function mostrar_atletas(atletas){
    imprimir_tabla(Atleta);
}

function mostrar_estadistica(atletas){
    let mayor = [];
    mayor.push(Atleta.slice().sort((c1, c2) => c2.edad - c1.edad)[0]);

    let menor = [];
    menor.push(Atleta.slice().sort((c1, c2) => c1.edad - c2.edad)[0]);

    let mensaje = document.getElementById("msg-estadisticas");
    mensaje.textContent = "Mayor: " + mayor + ", Menor: " +menor;
}

function inscribir_atleta(atletas){
    let nombre = window.prompt("Introduce el nombre: ");
    let apellidos = window.prompt("Introduce el Apellidos: ");
    let categoria = window.prompt("Introduce la categoria: ");
    let edad = parseInt(window.prompt("Introduce la edad: "));
    let especialidad = window.prompt("Introduce la especialidad: ");
    let dorsal = parseInt(window.prompt("Introduce el dorsal: "));
    let mejor_marca = parseFloat(window.prompt("Introduce tu mejor marca personal: "));

    let atleta = new Atleta(nombre, apellidos, categoria, edad, especialidad, dorsal, mejor_marca);
    atletas.push(atleta);
    imprimir_tabla(Atleta);
}