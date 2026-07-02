function Cart(){
  const cart={
    cartItem:undefined,

    loadFromStorage(){
        if(!this.cartItem){
        this.cartItem=[{
            productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            quantity: 2,
            deliveryOptionId: '1'
        },{
            productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
            quantity: 1,
            deliveryOptionId: '2'
            }];
        }
    },

    addToCart(productId){
        let matchingItem;
        this.cartItem.forEach((item)=>{
          if(productId==item.productId){
            matchingItem=item;
          }
        });

        if(matchingItem){
          matchingItem.quantity+=1;
        }
        else{
          this.cartItem.push({
            productId: productId,
            quantity:1,
            deliveryOptionId: '1'
          }); 
        }
        this.saveToStorage();
    },
    saveToStorage() {
        localStorage.setItem('cart', JSON.stringify(this.cartItem));
    },

    removeFromcart(productId){
    const newCart=[];
    this.cartItem.forEach((cartItem)=>{
        if(cartItem.productId!=productId){
        newCart.push(cartItem);
        };
    });
    this.cartItem=newCart;
    this.saveToStorage();
    },

    updateDeliveryOption(){
    let matchingItem;
    this.cartItem.forEach((item)=>{
    if(productId==item.productId){
        matchingItem=item;
    }
    });

    matchingItem.deliveryOptionId=deliveryOptionId;
    }
  };

  return cart;
}

const cart=Cart();
const buisnessCart=Cart();
console.log(cart);
console.log(buisnessCart);

cart.loadFromStorage();













