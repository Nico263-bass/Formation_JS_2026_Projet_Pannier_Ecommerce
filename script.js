const coupDeCoeur=[];
const panier=[];
let dataSet;
const searchProduct=document.querySelector('.searchProduct');
const shopingCard=document.querySelector('.icon');
const gallery=document.querySelector('.gallery');
const BtnFound=document.querySelector('.BtnFound');
const searchModal=document.querySelector('.searchModal');
const searchResults=document.querySelector('.searchResults');
const closeSearchModal=document.querySelector('.closeSearchModal');

const ajouterAuPanier=(produit)=>{
    panier.push(produit.title);
    shopingCard.textContent=panier.length;
    shopingCard.style.display="flex";
};

 const getData=async()=>{
    const getArticle= await fetch('https://fakestoreapi.com/products');
    const response= await getArticle.json();
    dataSet=response;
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
              ajouterAuPanier(element);
              alert(`${element.title} \n ajouté au panier`);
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

const afficherResultats=(produits, recherche)=>{
    searchResults.innerHTML='';

    if (!produits.length) {
        searchResults.innerHTML=`<p class="noResult">Aucun produit ne correspond à « ${recherche} ».</p>`;
    }

    produits.forEach(produit=>{
        const fiche=document.createElement('article');
        fiche.classList.add('productDetail');
        fiche.innerHTML=`
            <img src="${produit.image}" alt="${produit.title}">
            <div class="productInfo">
                <p class="productCategory">${produit.category}</p>
                <h3>${produit.title}</h3>
                <p class="productPrice">${produit.price} €</p>
                <p class="productDescription">${produit.description}</p>
                <p class="productRating">Note : ${produit.rating.rate}/5 (${produit.rating.count} avis)</p>
                <button type="button" class="btnAjout">Ajouter au panier</button>
            </div>`;
        fiche.querySelector('.btnAjout').addEventListener('click',()=>{
            ajouterAuPanier(produit);
            fiche.querySelector('.btnAjout').textContent='Ajouté au panier ✓';
        });
        searchResults.appendChild(fiche);
    });

    searchModal.classList.add('isOpen');
    searchModal.setAttribute('aria-hidden','false');
    closeSearchModal.focus();
};

BtnFound.addEventListener('click',()=>{
    const recherche=searchProduct.value.trim();
    if (!dataSet) return;
    const foundedProduct=dataSet.filter(produit=>
        produit.title.toLowerCase().includes(recherche.toLowerCase()) ||
        produit.category.toLowerCase().includes(recherche.toLowerCase())
    );
    afficherResultats(foundedProduct, recherche || 'votre recherche');
});

searchProduct.addEventListener('keydown',(event)=>{
    if (event.key==='Enter') BtnFound.click();
});

const fermerResultats=()=>{
    searchModal.classList.remove('isOpen');
    searchModal.setAttribute('aria-hidden','true');
};

closeSearchModal.addEventListener('click',fermerResultats);
searchModal.addEventListener('click',(event)=>{
    if (event.target===searchModal) fermerResultats();
});
document.addEventListener('keydown',(event)=>{
    if (event.key==='Escape' && searchModal.classList.contains('isOpen')) fermerResultats();
});
