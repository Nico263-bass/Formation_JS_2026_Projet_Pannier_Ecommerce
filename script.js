const coupDeCoeur=[];
const panier=[];
const shopingCard=document.querySelector('.icon');
const gallery=document.querySelector('.gallery');
console.log(gallery);
 const getData=async()=>{
    const getArticle= await fetch('https://fakestoreapi.com/products');
    const response= await getArticle.json();
    response.map(element=>{
        const cardItem=document.createElement('div');
              cardItem.classList.add('cardItem');
              gallery.appendChild(cardItem);
         
        const imgCard=document.createElement('img');
              imgCard.classList.add('img');
              imgCard.setAttribute('src',element.image);
              cardItem.appendChild(imgCard);

        const btnAjout=document.createElement('button');
              btnAjout.textContent='ajouter';
              btnAjout.classList.add('btnAjout');
              btnAjout.addEventListener('click',()=>{
              panier.push(element.title);
              alert(`${element.title} \n ajouté au panier`);
              shopingCard.textContent=panier.length;
              shopingCard.style.display="flex";
              })
              cardItem.appendChild(btnAjout);
        const produitName=document.createElement('span');
              produitName.textContent=element.title;
              cardItem.appendChild(produitName);
        const prixProduit= document.createElement('span');
              prixProduit.textContent=`Prix :${element.price} Euro`;
              prixProduit.classList.add('prix');
              cardItem.appendChild(prixProduit);

            
    })
};
getData();