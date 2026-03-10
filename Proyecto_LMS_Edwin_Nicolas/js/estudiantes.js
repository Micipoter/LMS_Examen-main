let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || []

const tabla = document.getElementById("tablaEstudiantes")
const buscar = document.getElementById("buscar")
const estudianteFormForm = document.getElementById("estudianteForm")

const codigo = document.getElementById("codigo")
const nombres = document.getElementById("nombres")
const apellidos = document.getElementById("apellidos")
const email = document.getElementById("email")
const grupo = document.getElementById("grupo")

let editandoIndex = null

render()

estudianteForm.addEventListener("submit", d => {

    e.preventDefault()

    if(
        codigo.value.trim() === "" ||
        nombres.value.trim() === "" ||
        apellidos.value.trim() === "" ||
        email.value.trim() === "" ||
        grupo.value.trim() === ""
    ){
        alert("Todos los campos son obligatorios.")
        return
    }

    const codigoExiste = estudiantes.some((d, index) => 
        d.codigo === codigo.value && index !== editandoIndex
    )

    if(codigoExiste){
        alert("Ya hay un estudiante registrado con ese código.")
        return
    }

    const nuevoEstudiante = {

        codigo: codigo.value,

        nombre: nombres.value + " " + apellidos.value,

        email: email.value,

        grupo: grupo.value
    }

    if(editandoIndex !== null){

        estudiantes[editandoIndex] = nuevoEstudiante
        editandoIndex = null

    } else {

        estudiantes.push(nuevoEstudiante)

    }

    guardar()

    estudianteForm.reset()

})


buscar.addEventListener("input", () => {

    render(buscar.value)

})


function guardar(){

    localStorage.setItem("estudiantes", JSON.stringify(estudiantes))

    render()

}

function eliminar(i){

    const cursos = JSON.parse(localStorage.getItem("cursos")) || []

    const estudianteCodigo = estudiantes[i].codigo

    const estaAsignado = cursos.some(c => c.estudianteCodigo === estudianteCodigo)

    if(estaAsignado){

        alert("No se puede eliminar al estudiante ya que esta registrado en un programa.")

        return

    }

    if(confirm("¿Seguro que deseas eliminar el registro del estudiante?")){

        estudiantes.splice(i,1)

        guardar()

    }

}


function editar(i){

    const d = estudiantes[i]

    codigo.value = d.codigo

    const partes = d.nombre.split(" ")

    nombres.value = partes[0] || ""

    apellidos.value = partes.slice(1).join(" ") || ""

    email.value = d.email

    grupo.value = d.grupo

    editandoIndex = i

}


function render(filtro=""){

    if(!tabla) return

    tabla.innerHTML=""

    estudiantes

    .filter(d => d.nombre.toLowerCase().includes(filtro.toLowerCase()))

    .forEach((d,i)=>{

        tabla.innerHTML+=`

        <tr>

            <td>${d.codigo}</td>

            <td>${d.nombre}</td>

            <td>${d.email}</td>

            <td>${d.grupo}</td>

            <td>

                <button onclick="editar(${i})">
                Editar
                </button>

                <button onclick="eliminar(${i})">
                Eliminar
                </button>

            </td>

        </tr>

        `
    })

}