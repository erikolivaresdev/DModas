# **Estructura Funcional del Sistema**

## **Catálogo Web D’Modas**

## **1\. Introducción**

El presente documento define la estructura funcional del sistema **Catálogo Web D’Modas**, describiendo los módulos principales, las funcionalidades de cada uno, los tipos de usuarios que interactúan con la aplicación y las acciones que podrán realizar dentro del sistema.

El objetivo de este documento es establecer de forma clara cómo se comportará la solución desde el punto de vista funcional, sirviendo como base para la posterior fase de desarrollo.

## **2\. Visión general del sistema**

El sistema estará compuesto por una **parte pública**, dirigida a los clientes o visitantes de la web, y una **parte privada o administrativa**, orientada a la gestión del catálogo por parte de la empresa.

La web permitirá presentar la empresa, mostrar sus productos organizados por categorías y facilitar el contacto con posibles clientes. Por otro lado, el panel de administración permitirá gestionar de forma sencilla e intuitiva las categorías y los productos mostrados en el catálogo.

El sistema estará diseñado para ser utilizado tanto desde ordenador como desde dispositivos móviles, prestando especial atención a la usabilidad del panel administrativo, ya que será utilizado principalmente por la propietaria del negocio.

## **3\. Usuarios del sistema**

### **3.1. Usuario visitante**

Es cualquier persona que accede a la web para consultar información sobre la empresa y visualizar los productos del catálogo.

Este usuario podrá:

* acceder a la página principal  
* navegar por las categorías  
* visualizar productos  
* consultar la descripción de cada producto  
* utilizar el buscador del catálogo  
* contactar con la empresa a través de WhatsApp  
* acceder a Instagram y otros medios de contacto visibles en la web

Este usuario no podrá:

* modificar contenidos  
* acceder al panel de administración  
* visualizar información interna del sistema

### **3.2. Usuario administrador**

Es el usuario autorizado para gestionar el contenido del catálogo.

En este proyecto existirán dos administradores principales:

* la propietaria del negocio  
* el desarrollador, como apoyo técnico y de mantenimiento

El panel administrativo deberá ser intuitivo, sencillo y usable desde móvil, ya que será utilizado principalmente por la propietaria del negocio.

El administrador podrá:

* iniciar sesión  
* gestionar categorías  
* gestionar productos  
* ocultar o mostrar información  
* actualizar el catálogo sin necesidad de conocimientos técnicos

## **4\. Módulos principales del sistema**

El sistema se divide en dos módulos principales:

### **4.1. Módulo público**

Corresponde a la parte visible de la web para los clientes o visitantes.

### **4.2. Módulo de administración**

Corresponde a la parte privada del sistema, desde la cual se gestionará el contenido del catálogo.

## **5\. Funcionalidades del módulo público**

## **5.1. Página principal**

La página principal tendrá como finalidad presentar la empresa y servir como punto de entrada al catálogo.

Deberá incluir:

* presentación breve de la empresa  
* identidad visual de la marca D’Modas  
* invitación clara a explorar el catálogo  
* acceso destacado al catálogo  
* posible visualización de productos destacados  
* acceso a medios de contacto  
* footer con redes sociales y datos de contacto

## **5.2. Catálogo**

La sección de catálogo permitirá al usuario consultar los productos disponibles de forma organizada.

Deberá incluir:

* listado de categorías visibles  
* acceso a los productos pertenecientes a cada categoría  
* buscador por nombre  
* filtrado por categoría  
* navegación clara e intuitiva

Solo se mostrarán:

* categorías activas y visibles  
* productos visibles

## **5.3. Vista por categoría**

Cada categoría tendrá su propia vista o sección dentro del catálogo, donde se mostrarán los productos asociados a la misma.

En esta vista se mostrará:

* nombre de la categoría  
* productos pertenecientes a dicha categoría  
* imagen de cada producto  
* nombre del producto  
* descripción del producto  
* contenido o capacidad, únicamente cuando corresponda

## **5.4. Detalle o ficha de producto**

Cada producto tendrá una ficha de visualización individual o una presentación clara dentro de la categoría.

La información mostrada será:

* imagen  
* nombre  
* descripción  
* contenido, si aplica  
* acceso a contacto por WhatsApp

## **5.5. Contacto**

La web facilitará el contacto con la empresa mediante distintos canales.

Los medios de contacto contemplados en esta primera versión serán:

* WhatsApp  
* teléfono  
* Instagram

El botón principal de contacto será **WhatsApp**, y podrá abrir un mensaje predefinido del tipo:

“Hola, me interesa este producto…”

También se integrarán enlaces visibles a Instagram y teléfono, preferiblemente en el footer y en otras zonas estratégicas de la web cuando resulte conveniente.

## **6\. Funcionalidades del módulo de administración**

## **6.1. Inicio de sesión**

El sistema contará con una pantalla de acceso restringido para administradores.

Esta funcionalidad permitirá:

* autenticación de usuarios autorizados  
* protección del panel de administración  
* acceso seguro a la gestión del catálogo

## **6.2. Panel principal**

El panel principal actuará como pantalla inicial del área administrativa.

Desde él se podrá acceder de forma sencilla a:

* gestión de categorías  
* gestión de productos

El diseño deberá priorizar:

* simplicidad  
* claridad visual  
* facilidad de uso desde móvil  
* navegación rápida

## **6.3. Gestión de categorías**

El administrador podrá gestionar las categorías del catálogo.

Acciones permitidas:

* crear categorías  
* editar categorías  
* activar categorías  
* desactivar categorías  
* ocultar categorías  
* eliminar categorías  
* mantener categorías vacías de forma temporal

Una categoría podrá permanecer vacía si así se necesita. También podrá ocultarse cuando no deba mostrarse públicamente, por ejemplo si no tiene productos activos o si la empresa decide despublicarla temporalmente.

## **6.4. Gestión de productos**

El administrador podrá gestionar los productos del catálogo.

Acciones permitidas:

* crear productos  
* editar productos  
* subir imagen  
* cambiar imagen  
* ocultar productos  
* mostrar productos  
* eliminar productos  
* asignar productos a una categoría  
* indicar si un producto debe mostrarse como destacado  
* modificar la descripción  
* indicar el contenido o capacidad cuando corresponda

El sistema deberá permitir tanto **ocultar** cómo **eliminar** productos, según las necesidades de gestión.

## **7\. Reglas funcionales del sistema**

Para garantizar el correcto comportamiento del sistema, se establecen las siguientes reglas funcionales:

1. Solo los usuarios administradores autenticados podrán modificar la información del catálogo.  
2. Los visitantes solo podrán consultar la información pública.  
3. Un producto deberá pertenecer a una categoría.  
4. Sólo se mostrarán públicamente los productos marcados como visibles.  
5. Solo se mostrarán públicamente las categorías activas y visibles.  
6. El campo de contenido del producto será opcional.  
7. Si un producto no tiene contenido definido, dicho dato no se mostrará.  
8. Las categorías podrán permanecer vacías temporalmente.  
9. Las categorías podrán ocultarse manualmente si así lo decide el administrador.  
10. El panel administrativo deberá ser usable desde dispositivos móviles.  
11. La navegación pública deberá facilitar el acceso rápido al catálogo y al contacto por WhatsApp.  
12. El sistema podrá incluir productos destacados en la página principal.

## **8\. Alcance funcional de la primera versión**

La primera versión del sistema incluirá exclusivamente las funcionalidades necesarias para disponer de un catálogo digital administrable.

### **Incluye:**

* presentación de la empresa  
* catálogo web  
* organización por categorías  
* buscador  
* visualización de productos  
* contacto por WhatsApp, teléfono e Instagram  
* panel administrativo  
* gestión de categorías  
* gestión de productos  
* visibilidad y ocultación de contenidos  
* adaptación a dispositivos móviles

### **No incluye:**

* precios públicos  
* control de stock  
* carrito de compra  
* pedidos online  
* pagos en línea  
* clientes registrados  
* gestión de ventas  
* facturación  
* pasarela de pago  
* funcionalidades sociales como comentarios o valoraciones

## **9\. Flujo general de uso del sistema**

### **Flujo del visitante**

1. El usuario entra en la página principal.  
2. Conoce la empresa y accede al catálogo.  
3. Navega por categorías o utiliza el buscador.  
4. Visualiza productos y sus descripciones.  
5. Si le interesa un producto, contacta con la empresa por WhatsApp, teléfono o Instagram.

### **Flujo del administrador**

1. El administrador accede al login.  
2. Entra al panel administrativo.  
3. Gestiona categorías y productos.  
4. Publica, oculta, modifica o elimina información según necesidad.  
5. Mantiene actualizado el catálogo desde ordenador o móvil.

## **10\. Criterios de calidad funcional**

La solución se considerará funcionalmente adecuada si cumple con los siguientes criterios:

* permite mostrar el catálogo de forma clara y ordenada  
* facilita al usuario encontrar productos por categoría o búsqueda  
* permite contactar rápidamente con la empresa  
* permite a la administradora actualizar el contenido sin dificultad  
* ofrece buena experiencia de uso en móvil  
* mantiene una estructura preparada para crecer en futuras versiones

## **11\. Evolución futura del sistema**

Aunque esta primera versión tendrá un alcance limitado, el sistema se diseñará con posibilidad de ampliación futura. En siguientes fases podrán incorporarse funcionalidades como:

* control de stock  
* gestión interna de inventario  
* aplicación móvil  
* historial de cambios  
* gestión de pedidos  
* precios internos  
* nuevas formas de contacto o automatización

