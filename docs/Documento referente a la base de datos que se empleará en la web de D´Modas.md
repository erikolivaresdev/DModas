# Documento referente a la base de datos que se empleará en la web de D´Modas.

## **Tabla `categories`**

Campos recomendados:

* `id`  
   tipo: `UUID` o `INTEGER`  
* `name`  
   tipo: `VARCHAR(100)` o `TEXT`  
* `slug`  
   tipo: `VARCHAR(120)` o `TEXT`  
* `description`  
   tipo: `TEXT`  
* `is_active`  
   tipo: `BOOLEAN`  
* `sort_order`  
   tipo: `INTEGER`  
* `created_at`  
   tipo: `TIMESTAMP`  
* `updated_at`  
   tipo: `TIMESTAMP`

## **Tabla `products`**

Campos recomendados:

* `id`  
   tipo: `UUID` o `INTEGER`  
* `name`  
   tipo: `VARCHAR(150)` o `TEXT`  
* `slug`  
   tipo: `VARCHAR(160)` o `TEXT`  
* `description`  
   tipo: `TEXT`  
* `content`  
   tipo: `VARCHAR(50)` o `TEXT`  
* `show_content`  
   tipo: `BOOLEAN`  
* `image_url`  
   tipo: `TEXT`  
* `category_id`  
   tipo: igual al tipo de `categories.id`  
* `is_visible`  
   tipo: `BOOLEAN`  
* `is_featured`  
   tipo: `BOOLEAN`  
* `created_at`  
   tipo: `TIMESTAMP`  
* `updated_at`  
   tipo: `TIMESTAMP`

Relación:

* `category_id` es **FK** que referencia `categories.id`

## **Tabla `users_admins`**

Campos recomendados:

* `id`  
   tipo: `UUID`  
* `full_name`  
   tipo: `VARCHAR(120)` o `TEXT`  
* `role`  
   tipo: `VARCHAR(30)` o `TEXT`  
* `created_at`  
   tipo: `TIMESTAMP`  
* `updated_at`  
   tipo: `TIMESTAMP`

