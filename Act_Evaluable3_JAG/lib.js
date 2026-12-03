function ini_datos(){
    atletas = [
        new Atleta("Juan", "Navarro Dominguez", "Sub-16", 15, "100 metros",  209, 32.4),
        new Atleta("Paco", "Nuñez Jimenez", "Sub-20", 19, "1.500 metros", 18, 30.30),
        new Atleta("Juan", "Navarro Dominguez", "Senior", 21, "400 metros", 106, 56.8)
    ];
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
    informacion_atletas(atletas);
}

function vaciar_tabla(){
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    cuerpo_tabla.textContent = "";
}

function filtrar_atletas(atletas) {
    let atletaC = window.prompt("Introduce la Categoría: ").toUpperCase();

    console.log(atletaC);
    if (atletas && atletaC) {
        let atletas_cate = atletas.filter(atleta => atleta.categoria.toUpperCase() === atletaC);
        if (atletas_cate.length > 0) {
            imprimir_tabla(atletas_cate);
        } else {
            console.log("No existe la categoría.");
        }
    }
}

function mostrar_atletas(atletas){
    imprimir_tabla(atletas);
}

function mostrar_estadistica(atletas){
    let media = 0;
    let mayor = 0;
    let menor = Infinity;
    
    atletas.forEach(atleta =>{
        if(atleta.edad > mayor){
            mayor = atleta.edad;
        }

        if(atleta.edad < menor){
            menor = atleta.edad;
        }
        media += atleta.edad; 

    });


    let mensaje = document.getElementById("msg-estadisticas");
    mensaje.textContent = "Mayor: " + mayor + ", Menor: " +menor + " y Media: " + media / atletas.length;
;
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
    imprimir_tabla(atletas);
}

function dar_de_baja(atletas){
    let dorsal_baja = parseInt(window.prompt("Introduce el dorsal del atleta que quieres eliminar: "));

    let indice;
    atletas.forEach((atleta,idx) => {
        if(dorsal_baja === atleta.dorsal){
            indice = idx;
        }
    }
);
    atletas.splice(indice, 1);
    imprimir_tabla(atletas);

}

function informacion_atletas(atletas){

    let mensaje = document.getElementById("msg-datos");
    mensaje.textContent = "Se muestran " + atletas + " de " + atletas.length + " atletas registrados";
}