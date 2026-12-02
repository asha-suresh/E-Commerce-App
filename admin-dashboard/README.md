# E-commerce Admin Dashboard (React + Vite)

Admin panel with a sidebar layout: overview, product management and user management.

## Run

```bash
cd admin-dashboard
npm install
npm run dev        # http://localhost:3001
```

Start discovery-service, api-gateway (:8080), user-service and product-service first.
`/api/*` is proxied by Vite to the gateway. Optional settings are in `.env.example`
(`VITE_CURRENCY` for price display, `VITE_IMAGE_BASE_URL` for product images).

## Screens

- **Overview**: product, user and category counts; latest products; recent users.
- **Products**: paged table (server-side paging and sorting), search and category filter on the
  current page, add (with up to 5 images), view, edit, delete.
- **Users**: table with search, gender filter and paging, add, view, edit, delete
  (you can't delete the account you're signed in with).

## Endpoints used

| Action          | Call                                                                 |
|-----------------|----------------------------------------------------------------------|
| Sign in         | `POST /api/auth/login`                                               |
| List products   | `GET /api/product/list?pageNo&pageSize&sortBy&sortDir`              |
| Categories      | `GET /api/product/listCategory`                                      |
| Add product     | `POST /api/product/add` multipart: `productJson` (JSON string) + `images` |
| Update product  | `PUT /api/product/update` multipart: `product` (JSON part) + `images` |
| Delete product  | `DELETE /api/product/?productID=`                                    |
| List users      | `GET /api/user/list`                                                 |
| Add user        | `POST /api/auth/register` (so the password is hashed)               |
| Update user     | `PUT /api/user/update/{id}` (UpdateUserDTO)                          |
| Delete user     | `DELETE /api/user/delete/{id}`                                       |

## Backend issues found (fix these for the dashboard to work fully)

1. **Products with images can't be returned.** `ProductImage.product` has no `@JsonIgnore` /
   `@JsonBackReference`, so serialising a product with images loops forever (Product → images →
   product → …) and the list/get calls fail. Add `@JsonIgnore` on `ProductImage.product`.
2. **New products lose their category.** `ProductServiceImpl.addProduct` validates `category` but never
   calls `product.setCategory(...)`.
3. **Product images aren't reachable over HTTP.** They're saved to the `uploads/` folder on disk with no
   resource handler serving them. Expose that folder (e.g. a `WebMvcConfigurer` resource handler
   for `/uploads/**`) and set `VITE_IMAGE_BASE_URL`.
4. **`images` is a required part on add and update.** Update ignores images entirely, so the dashboard
   sends an empty placeholder file. `@RequestPart(value = "images", required = false)` is cleaner.
5. **There is no admin role.** Every account is `ROLE_USER` and `/api/user/**` and `/api/product/**` only
   check for a valid token (product-service checks nothing), so any signed-in user can use this dashboard.
   Add a `ROLE_ADMIN`, put the role in the JWT, and restrict these endpoints with it.
6. **`/api/user/list` returns password hashes.** Mark `User.password` with
   `@JsonProperty(access = WRITE_ONLY)` or return a DTO.
7. **`phoneNumber` is a Java `int`**, so most 10-digit phone numbers don't fit. Change it to `String`.
8. **`/api/user/add` saves the password unhashed.** The dashboard uses `/api/auth/register` instead.
