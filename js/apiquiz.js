var urlBase = "https://api.jikan.moe/v4/top/"
var peliculasJson = null
function consumirAPI(){
    var path = "anime?type=ona"
    var endPoint = urlBase + path
    fetch(endPoint)
    .then(respuesta => respuesta.json())
    .then(peliculasJson => {
        this.peliculasJson = peliculasJson
        agregarPeliculaTabla(peliculasJson)
        adicionarDatosCombo(peliculasJson)

    })
}
function agregarPeliculaTabla(peliculasJson){
    peliculasJson.data.forEach(pelicula => {
        adicionarPelicula(pelicula)
       
    });
    
}

function adicionarDatosCombo(peliculasJson) {

    var cbxPeliculas = document.getElementById("cbxPeliculas")
    cbxPeliculas.addEventListener('change', buscarPelicula)

    peliculasJson.data.forEach(pelicula => {

        var option = crearTagConTexto('option', pelicula.title_english)
        adicionarTagAContenedor(option,cbxPeliculas)
        
    });
}


function buscarPelicula() {

    tblPeliculas.tBodies[0].innerHTML = ""

    var peliculaSeleccionada = cbxPeliculas.value
    var peliculaEncontrada = peliculasJson.data.find(pelicula => pelicula.title_english == peliculaSeleccionada)
    if(peliculaEncontrada)
        adicionarPelicula(peliculaEncontrada)

}

function adicionarPelicula(pelicula) {
        var fila = tblPeliculas.tBodies[0].insertRow(-1)
        var columnaTituloIngles = fila.insertCell(0)
        var columnaTituloJapones = fila.insertCell(1)
        var columnnaImagen = fila.insertCell(2)
        var columnaNumeroEpisodios = fila.insertCell(3)
        var columnaDuracion = fila.insertCell(4)
        var imagen = crearImagen(pelicula.images.jpg.image_url, "")
      
        
        columnaTituloIngles.innerHTML = pelicula.title_english
        columnaTituloJapones.innerHTML = pelicula.title_japanese 
        columnaNumeroEpisodios.innerHTML = pelicula.episodes 
        columnaDuracion.innerHTML = pelicula.duration
        columnnaImagen.appendChild(imagen)
}