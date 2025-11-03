const args = process.argv.slice(2);
const metodo = args[0];
const recurso = args[1];
const title = args[2];
const price = parseFloat(args[3]);
const category = args[4];
const URL = `https://fakestoreapi.com/${recurso}`


if(metodo === 'GET'){
console.log(process.argv)

  fetch(URL)
  .then(response => response.json())
  .then(data => console.log(data));
}else if(metodo === 'POST'){
  const product = { title: title, price: price , category: category };
  fetch(URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(product)
})
  .then(response => response.json())
  .then(data => console.log(data));
}else if(metodo === 'DELETE'){
  fetch(URL, {
  method: 'DELETE'
})
  .then(response => response.json())
  .then(data => console.log(data));
}
  




