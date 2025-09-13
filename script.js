document.addEventListener('DOMContentLoaded', () => {
    const addCartBtn = document.querySelectorAll('.addcart');
    const cartItemContainer = document.getElementById('itemsDisplayed');
    const confirmList = document.getElementById('confirmList');
    const cartHeader = document.getElementById('cart-header');
    const cartMessages = document.getElementById('cartMessages');
    const totalOrder = document.getElementById('totalOrder');
    const totalPrice = totalOrder.querySelector('#totalPrice');
    const deliveryMessage = document.getElementById('delivery');
    const confirmOrder = document.getElementById('confirmOrder');
    const ConfirmedOrderCont = document.getElementById('confirmationOrder');
    const confrimOrderTotal = document.getElementById('confirmTotal');    
    const confirmPrice = confrimOrderTotal.querySelector('#confirmPrice')
    const newOrder = document.getElementById('newOrder');


    let cart = [];

    function renderCart() {
        cartItemContainer.innerHTML = '' ;  
        // to clear elts in the cart items

        let total = 0;

        if (cart.length === 0){
            cartMessages.style.display = 'flex';
            totalOrder.style.display = 'none';
            deliveryMessage.style.display = 'none';
            confirmOrder.style.display = 'none';
            ConfirmedOrderCont.style.display = 'none';
            cartHeader.textContent = 'Your Cart(0)';
        } 
        else{
            cartMessages.style.display ="none";
            totalOrder.style.display = 'flex';
            deliveryMessage.style.display = 'flex';
            confirmOrder.style.display = 'flex';
            cartHeader.textContent = `Your Cart (${cart.length})`;

            cart.forEach(item => {
                const itemElt = document.createElement('div');
                itemElt.classList.add('cartItem');
                itemElt.innerHTML =`
                 <p>${item.name}</p>
                 <div class="div"> 
                    <div  class="cartQty"> 
                        <p>${item.quantity}x </p>
                        <p>@$${item.price.toFixed(2)}</p>
                        <p>$${(item.quantity * item.price).toFixed(2)}</p>
                   </div>
                   <div class="cartImg">
                        <img src="images/icon-remove-item.svg" alt="">
                   </div>
                 </div>

                `;

                cartItemContainer.appendChild(itemElt);
                // to add or double when a neww elt is added
                total += item.quantity * item.price;
            });
            totalPrice.textContent = `$${total.toFixed(2)}`;
           
        }

    }

    function renderConfirmOrder() {
        confirmList.innerHTML = '';
        let confrimTotal = 0;

        if(cart.length > 0){
            cart.forEach(item => {
                const confirmedItemElt = document.createElement('div');
                confirmedItemElt.classList.add('confirmOrderItem');
                confirmedItemElt.innerHTML =`
                <div class="COT">
                    <div class="confirmItemImg"> 
                       <img src = "${item.imageSrc}" >

                       <div class="confirmItemDetails"> 
                           <p>${item.name}</p>
                            <div class="confirmedQty"> 
                              <p class="p1">${item.quantity}x </p>
                                <p>@$${item.price.toFixed(2)}</p>
                            </div>
                        </div>
                    </div>
             
                    <div class="totalconf">
                       <p class="p2">$${(item.quantity * item.price).toFixed(2)}</p>
                    </div>
                </div>
               
                `;
                confirmList.appendChild(confirmedItemElt);
                confrimTotal += item.quantity * item.price;
            });

            if(confirmPrice) {
                confirmPrice.textContent = `$${confrimTotal.toFixed(2)}`;
            }
        }
                
    }

    function addToCart(e) {
        const picBox = e.target.closest('.picbox');
        const addBtn = e.target.closest('.addcart');
        const foodCounters = picBox.querySelector('.fcounters');
        const desertName = picBox.querySelector('.desname').textContent;
        const desertPrice = parseFloat(picBox.querySelector('.price').textContent.replace('$',''));
        const displayQty = picBox.querySelector('.cartnumber');
        const imageSrc = picBox.querySelector('img').src;

        // to check if the item is aleady in the cart array👇
       const itemExistence = cart.find(item => item.name === desertName);

        if(itemExistence){
            itemExistence.quantity++;
        }
        else{
            cart.push({
                name:desertName,
                price:desertPrice,
                quantity: 1,
                imageSrc:imageSrc
            });
        }

        // to update the display qty for the item choosen
        displayQty.textContent = cart.find(item => item.name === desertName).quantity;
        
        if(addBtn) {
            addBtn.style.display = 'none';
        }
        if(foodCounters) {
            foodCounters.style.display = 'flex';
        }

        // to add the border color when the addcart is active
        if(picBox){
            picBox.classList.add('inPicBox');
        }

        renderCart();
    
    }

    function addIconFxn(e) {
        const picBox = e.target.closest('.picbox');
        const displayQty = picBox.querySelector('.cartnumber');
        const desertName = picBox.querySelector('.desname').textContent;
        const itemInCart = cart.find(item => item.name === desertName);
        
        if(itemInCart) {
            itemInCart.quantity++;
            displayQty.textContent = itemInCart.quantity;
            renderCart();
        }

    }
    function removeIconFxn(e) {
        const picBox = e.target.closest('.picbox');
        const displayQty = picBox.querySelector('.cartnumber');
        const desertName = picBox.querySelector('.desname').textContent;
        const addBtns = picBox.querySelector('.addcart');
        const foodCounters = picBox.querySelector('.fcounters');
        const itemIndex = cart.findIndex(item => item.name === desertName);

        if(itemIndex !== -1) {
            if(cart[itemIndex].quantity > 1) {
                cart[itemIndex].quantity--;
                displayQty.textContent = cart[itemIndex].quantity;
                    renderCart();
            }
            else{
                //  if the qty is 1 and -se, remove item from cart
                cart.splice(itemIndex, 1);
                displayQty.textContent = '0';

                 if(addBtns) {
                addBtns.style.display = 'flex';
                }
               // to hide the entire foocounters when the items reches 0
                if(foodCounters) {
                foodCounters.style.display = 'none';
                }

               renderCart();
               //  to initially show the empty state of the cart ie removing the cart

               // to remove the color borders ehn the numbers turns 0
               if(picBox.classList.contains('inPicBox')) {
                    picBox.classList.remove('inPicBox');
               }
            }           
        }      

    }

    function removeCartItem(e){
        // to make sure the cartItem really exists
        const cartImgElt = e.target.closest('.cartImg');
        if(!cartImgElt) return; 

        const cartItemElt = cartImgElt.closest('.cartItem');
        if(!cartItemElt) return;

        
        // to get the itemNmae from the data attributes
        const itemName = cartItemElt.dataset.itemName;
        const itemIndex = cart.findIndex(item => item.name === itemName);

        if(!itemName) {
            return;
        }
        if (itemIndex !== -1) {
            cart.splice(itemIndex,1);

            const allPicBoxs = document.querySelectorAll('.picbox');

            allPicBoxs.forEach(picBox =>{
                 const desertName = picBox.querySelector('.desname').textContent;
                if(desertName === itemName) {
                    const displayQty = picBox.querySelector('.cartnumber');
                   if(displayQty){
                       displayQty.textContent = '0';
                    } 
                    const addBtns = picBox.querySelector('.addcart');
                    if(addBtns) {
                       addBtns.style.display ="flex";
                    }
                     const foodCounters = picBox.querySelector('.fcounters');
                    if(foodCounters) {
                       foodCounters.style.display = "none";
                    }
              }
            });
            renderCart();
        }

    }

    function handleconfirmOrder() {
       const finalOrder = cart;
        if(finalOrder.length === 0) {
            return;
        }

        renderConfirmOrder();

        if(ConfirmedOrderCont) {ConfirmedOrderCont.style.display = 'flex';}
        if (confirmOrder) {confirmOrder.style.display = 'none'}
        if(totalOrder) {totalOrder.style.display = 'none'}
        if(deliveryMessage) {deliveryMessage.style.display = 'none'}
        if(newOrder) {newOrder.style.display = 'flex'}

       // to reset the individual items display on the main page
        document.querySelectorAll('.picbox').forEach(picBox => {
            const addBtns = picBox.querySelector('.addcart');
            const foodcounters = picBox.querySelector('.fcounters');
            const displayQty = picBox.querySelector('.cartnumber');
            const inPicBoxs = picBox.classList.contains('inPicBox');

            if (addBtns){ addBtns.style.display = 'flex'};
            if (foodcounters) {foodcounters.style.display = 'none'};
            if (displayQty) {displayQty.textContent = '0'};
            if (inPicBoxs) {
                 picBox.classList.remove('inPicBox');
            }
           
        });        
    }
    
    function newOrderconf() {
        
        cart = [];
        renderCart();
        ConfirmedOrderCont.style.display = 'none';
        document.querySelectorAll('.picbox').forEach(picBox => {
            const addBtns = picBox.querySelector('.addcart');
            const foodcounters = picBox.querySelector('.fcounters');
            const displayQty = picBox.querySelector('.cartnumber');
            const inPicBoxs = picBox.classList.contains('inPicBox');

            if (addBtns) addBtns.style.display = 'flex';
            if (foodcounters) foodcounters.style.display = 'none';
            if (displayQty) displayQty.textContent = '0';
            if (inPicBoxs) picBox.classList.remove('inPicBox');       
        });

    }

    addCartBtn.forEach(button => {
        button.addEventListener('click' , addToCart)
    });

    document.addEventListener('click', (e) => {
        if(e.target.closest('.addicon1') || e.target.classList.contains('addicon1')){
            addIconFxn(e);
        }
        if(e.target.closest('.removeicon') || e.target.classList.contains('removeicon')){
            removeIconFxn(e);
        }
        if(e.target.closest('.cartImg') || e.target.classList.contains('cartImg')){
            removeCartItem(e);
        }
        if(e.target.closest('#confirmOrder')){
          if(cart.length > 0 ){
            handleconfirmOrder();
           }     
           else{
             alert("Your Cart is empty");
           }   
        }
        if(e.target.closest('#newOrder')){
            newOrderconf(e);
        }

    });

    renderCart();



})
// cart is an empty array containing the addcart , remove$add cart fxns