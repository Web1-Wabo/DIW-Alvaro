
const categorias = await obtenerCategorias();
ponerOpciones(categorias);


async function obtenerCategorias(){
    const url = "https://dummyjson.com/products/categories";

    const response = await fetch(url);
    const data = await response.json();

    return data;
}

function ponerOpciones(categorias){
    const eSelect = document.getElementById("eSelCategorias");
    eSelect.addEventListener("change", anadirArticulos)

    for(const categoria of categorias){
        const eOptionCat = document.createElement("option");
        eSelect.appendChild(eOptionCat);

        eOptionCat.setAttribute("value", categoria.name);
        eOptionCat.textContent = categoria.name;
    }

}

async function anadirArticulos(e){
    const eSelect = e.target;
    const categoriId = eSelect.value;

    const productos = await recuperarProductosDeLaCategoria(categoriId);

    const eSecArticulos = document.getElementById("eSecArticulos");

    eSecArticulos.innerHTML = "";

    for(const producto of productos){
        const eArticle = document.createElement("article");
        eSecArticulos.appendChild(eArticle);
    
        const eHeader = document.createElement("header")
        eArticle.appendChild(eHeader);
        eHeader.textContent = producto.title;

        const eDiv = document.createElement("div");
        eArticle.appendChild(eDiv);
        eDiv.textContent = producto.price;

        const eImg = document.createElement("img");
        eArticle.appendChild(eImg);
        eImg.setAttribute("src", producto.images)
    }
}

async function recuperarProductosDeLaCategoria (categoria){
    const url = "https://dummyjson.com/products/category/" + categoria;
    const response = await fetch(url);
    const data = await response.json();

    return data.products;
}



