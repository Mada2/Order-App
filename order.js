
import { menuArray} from './data.js'

const itemsSection = document.getElementById('items-section')

let order = []

//aceatsa functie genereaza html//
function renderMenu(){
    let html = ""

    menuArray.forEach(item => {
        //construim html pt fiecare produs//
        html += `
        <div class ="item">
        <span class = "emoji">${item.emoji}</span>
            <div class ="item-content">
                <div>
                    <h2 class="name">${item.name}</h2>
                    <p class="description">${item.ingredients.join(", ")}</p>
                    <h4 class="price"> $${item.price}</h4>
                </div>
            </div>
            
            <button class="add-btn" data-id="${item.id}">+</button> 
            
        </div>

        `
    })
    //insuflam HTML-ul in pagina
    itemsSection.innerHTML = html
}
//apelam functia - fara asta functia exista, dar nu se executa,  apare nimic.
renderMenu()

//detectarea clickului pe butonul add-btn, pt ca butoanele sunt create dinamic, folosim event delegation//
document.getElementById('items-section').addEventListener('click', (e) =>{
    if(e.target.classList.contains('add-btn')){
        const id = Number (e.target.dataset.id)
        addToOrder(id)
    }
})

//adaugarea in comanda, verifica daca produsul exista, daca da creste cantitatea
//daca nu exista il adauga
//reafiseaza comanda
function addToOrder(id) {
    const existingItem = order.find(item=> item.id === id)

    if (existingItem) {
        existingItem.quantity++
    } else{
        const menuItem = menuArray.find(item => item.id === id)
        order.push({...menuItem, quantity: 1 })
    }

    renderOrder()
}

//afisarea comenzii

function renderOrder(){
    let html = ""
    let total = 0

    if (order.length > 0){
        html += ` <h2 class = "your-order">Your order</h2>`
    }

    order.forEach(item => {
        total += item.price * item.quantity

        html += `
           <div class="order-item">
                <div class="order-item-left">
                    
                    <span class="order-item-name">
                        ${item.name} 
                        <span class="order-item-quantity">x ${item.quantity}</span>
                    </span>
                        <button class="remove-btn" data-id="${item.id}">remove</button>
                    
                </div>

                <p class="price-item">$${item.price * item.quantity}</p>   
        </div>
        `
    })

    if (order.length > 0){
        html += `
        <div class="summary">
            <span class="total">Total price: </span>
            <span class="total-price">$${total}</span>
        </div>
            <button class="complete-btn" id="complete-btn">Complete order</button>
        
    `
    }

    
    
        document.getElementById('order-items').innerHTML = html
  
    }
    



document.getElementById('order-items').addEventListener('click', (e)=>{
        if(e.target.classList.contains('remove-btn')){
            const id = Number (e.target.dataset.id)
            removeOrder(id)
        }
    })

        function removeOrder (id){
        const itemIndex = order.findIndex(item=> item.id === id)
        if (itemIndex !== -1) {
            if (order[itemIndex].quantity > 1){
                order[itemIndex].quantity--
            } else {
                order.splice(itemIndex, 1)
            }
            renderOrder()
        }

   
}