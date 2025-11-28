//import { productos } from "./productos.js";
import { agregarAlCarrito } from "./funcionescarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {

  const contenedor = document.getElementById("jeans-a-content"); 

  const carrito = obtenerCarrito();
  actualizarContador(carrito);

  //Las coas tienen que ser previamente definidas antes de usarlas.

    fetch("./data/productos.json") //pido algo...fetch. fECH ME DEVUELVE UNA PROMESA
    //3 funciones
        .then((res) => { //control de errores, si no se resolvio de forma correcta
          //hacer un throw new Error
          //es lo que yo resivo de lo anterior...RES
          //.then : lo espero, cuando lo resuelva ..lo resivo en .then((res). Lo mismo en los siguientes pasos.
          //yo le pido algo al then..la respuesta que me dé, yo las estoy esperando. El resto de los siguientes pasos. CON LOS THEN POSTERIORES.
          if (!res.ok) {
            throw new Error( `Error HTTP status: ${res.status}` );
          }
          return res.json();


        }) //return res.json()
        .then((data) => { 
          //hacemos todo lo que antes haciamos sin el jason
          //DATA es una función por lo tanto le puedo poner cualquier nombre
          data.forEach((producto) => {

              const tarjeta = document.createElement("article");
              tarjeta.classList.add("jeans-a-box");

              const img = document.createElement("img");
              img.src = producto.img; 
              img.alt = producto.nombre;

              const titulo = document.createElement("h3");
              titulo.textContent = producto.nombre;

              const precio = document.createElement("p");
              precio.textContent = `$${producto.precio}`;

              const boton = document.createElement("button");
                        boton.classList.add("btn-4");
              boton.textContent = "Agregar al carrito";

              boton.addEventListener("click", () => {
                agregarAlCarrito(producto);
              });

              tarjeta.appendChild(img);
              tarjeta.appendChild(titulo);
              tarjeta.appendChild(precio);
              tarjeta.appendChild(boton);

              contenedor.appendChild(tarjeta);
            });

        }) // for each
           //Estructuré lo mismo que ya tenia pero ahora el forEach ahora lo hago con data adentro de la funcion callback dentro del then.


        .catch((err) => {
          console.log(err);
        //console.log(err)
        
        }); 





});