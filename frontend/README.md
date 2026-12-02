# ShopEase — customer shop (React + Vite)

Home page, catalogue with categories and search, product pages, cart, wishlist, Stripe checkout and order
history, plus sign in / register / password reset.

## Run

```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
```

Start discovery-service, api-gateway (:8080) and the user, product, cart, order and payment services.
All calls go through the gateway; in dev Vite proxies `/api` to `http://localhost:8080`.
Settings are in `.env.example`.

## Pages

| Route | What it does |
|---|---|
| `/` | Hero, categories, today's deals, new arrivals |
| `/shop?category=&q=&deals=1&sort=&page=` | Catalogue with category chips, search, sort and paging |
| `/product/:id` | Gallery, price and discount, quantity, add to cart, buy now, wishlist, related products |
| `/cart` | Lines, quantity, remove, order summary |
| `/wishlist` | Saved items, add to cart, remove |
| `/checkout` | Review and pay; redirects to Stripe Checkout |
| `/checkout/success`, `/checkout/cancel` | Where Stripe sends the customer back |
| `/orders` | Order history with status progress and items |
| `/login`, `/register`, `/forgot-password` | Account |

Browsing is public; cart, wishlist, checkout and orders ask the customer to sign in and then return them
to where they were. Errors never blank the page: API failures pop up at the top, and a crash in one page
shows an error panel while the header keeps working.

## Endpoints used

| Feature | Call | Source |
|---|---|---|
| Products | `GET /api/product/list?pageNo&pageSize&sortBy&sortDir` | ProductController |
| Categories | `GET /api/product/listCategory` | ProductController |
| Product | `GET /api/product/get?productID=` (falls back to `/get/info`) | ProductController, ProductDto |
| Cart items | `GET /api/cart/view/items?userId=` | CartController, CartItemsDto |
| Add to cart | `POST /api/cart/{userId}/add/item?productId&quantity` | CartController |
| Change quantity | `PUT /api/cart/items?quantity=` (body: CartItem) | CartController |
| Remove from cart | `DELETE /api/cart/items/{cartItemId}` | CartController |
| Wishlist | `GET /api/wishlist/get/wishlistitems?userId=` | WishListController, WishListItemDto |
| Add to wishlist | `POST /api/wishlist/{userId}/items?quantity=1` (body: `{ productId }`) | WishListController |
| Remove from wishlist | `DELETE /api/wishlist/items/{wishListItemId}` | WishListController |
| Checkout | `POST /api/payment-service/checkout?userId=` → StripeResponse `{ sessionUrl, … }` | PaymentController |
| Orders | `GET /api/order/list?userId=` | OrderController |
| User id | `GET /api/user/list` (match on email) | UserController |

## Backend changes needed

1. **Orders 404 through the gateway.** `OrderController` has `@RestController("/api/order")`, which only names
   the bean. Use `@RestController` + `@RequestMapping("/api/order")`. Also add `@RequestParam` to `userId` in
   `viewAllOrders`.
2. **Cart quantity and remove are disabled.** `CartItemsDto` has no item id. Add `cartItemId` (the CartItem's id).
   The buttons switch on automatically when it's present. `PUT /api/cart/items` takes a `CartItem` entity;
   the frontend sends `{ cartItemId, productId }`, so make sure that matches the entity's id field name.
3. **Removing from the wishlist is disabled.** `WishListItemDto` has no item id. Add `wishListItemId`.
4. **No user id after login.** `AuthResponseDTO` only has `{ token, email }`, so the shop looks the user up in
   `/api/user/list` (which returns every user). Add `userId` to `AuthResponseDTO` or the JWT claims (the
   frontend reads `userId` from the token if present), or add a `GET /api/user/me` endpoint.
5. **Clear cart is broken.** `DELETE /api/cart/clear/items/{cartId}` binds a parameter named `userid`, so Spring
   can't match the path variable. The shop doesn't use it.
6. **Stripe redirect.** Set the Checkout session's `success_url` to
   `http://localhost:3000/checkout/success?session_id={CHECKOUT_SESSION_ID}` and `cancel_url` to
   `http://localhost:3000/checkout/cancel`.
7. **No search or category filter on `/api/product/list`.** Filtered views load up to 200 products and filter
   in the browser. Adding `category` and `q` params would scale better.
8. **Entity responses.** Orders come back as the `Order` entity. The page reads `orderId`, `status`,
   `totalAmount`, `createdAt` and `orderItems[{ productName, quantity, price }]`, with fallbacks for similar
   names. `CartItemsDto.price` is treated as the unit price.
