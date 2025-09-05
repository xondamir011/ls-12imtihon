import { movies } from "./movies.js";
const mainCard = document.getElementById('mainCard')

console.log(movies);

function renderList(item){
mainCard.innerHTML = "";
 item.forEach(product => {
  const div = document.createElement('div')
   div.classList.add('card')
   div.innerHTML = `
   <div class="card bg-base-100 w-96 shadow-xl shadow-slate-400 bg-gray-700 items-end p-6 grid-cols-3">
  <figure>
    <img
      src="spider7.png"
  </figure>
  <div class="card-body">
    <h2 class="card-title text-white">${product.Title}</h2>
    <p class="text-yellow-500">${product.fulltitle}</p>
      <div class="card-body">
        </div>
     <p class="text-primary font-bold"> movie: ${product.movie_year}</p>
      <p class="text-accent">movie: ${product.imdb_id}</p>
      <p class="text-fuchsia-500 font-bold">movie: ${product.language}</p>
  </div>
</div>

   `
   mainCard.append(div)
 });
}
renderList(movies)