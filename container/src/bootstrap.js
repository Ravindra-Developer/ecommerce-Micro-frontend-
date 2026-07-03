
import { render as productRender } from 'productlist_mfe/ProductListIndex'
import { render as cartRender } from 'cart_mfe/CartIndex'
import { render as paymentRender } from 'payment_mfe/Payment'

productRender(document.getElementById('products'));
cartRender(document.getElementById('cart-items'));
paymentRender(document.getElementById('payments'));