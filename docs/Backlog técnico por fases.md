# **Backlog técnico por fases**

## **Proyecto: Catálogo Web D’Modas**

## **1\. Objetivo del backlog**

El presente backlog técnico organiza el desarrollo del sistema en fases progresivas, priorizando primero las funcionalidades esenciales del catálogo web y dejando para etapas posteriores las mejoras y ampliaciones del sistema.

Su finalidad es servir como hoja de ruta para la implementación técnica del proyecto.

# **2\. Fase 0: preparación del proyecto**

Esta fase tiene como objetivo dejar listo el entorno de trabajo, la base técnica del proyecto y las decisiones iniciales de desarrollo.

## **Tareas**

* definir el stack tecnológico final  
* crear repositorio del proyecto  
* inicializar el proyecto en Visual Studio Code  
* configurar entorno de desarrollo  
* definir estructura de carpetas  
* preparar documento de prompts reutilizables para Claude/Codex  
* crear base de datos del proyecto  
* crear tablas iniciales  
* insertar datos de prueba  
* definir convenciones de nombres para tablas, campos, rutas y componentes

## **Resultado esperado**

Al finalizar esta fase, el proyecto debe estar listo para empezar a desarrollar funcionalidades reales.

# **3\. Fase 1: base de datos y estructura del sistema**

Esta fase se centra en construir la base lógica del sistema.

## **Tareas**

* crear tabla de categorías  
* crear tabla de productos  
* crear tabla de administradores o perfiles  
* definir claves primarias  
* definir claves foráneas  
* aplicar restricciones necesarias  
* crear script inicial de base de datos  
* registrar categorías de prueba  
* registrar productos de prueba  
* comprobar relaciones entre tablas

## **Resultado esperado**

El sistema ya debe poder almacenar categorías, productos y usuarios administradores de forma coherente.

# **4\. Fase 2: módulo público básico**

Esta fase consiste en construir la parte visible de la web.

## **Tareas**

* crear layout general de la web  
* crear página principal  
* crear sección de presentación de la empresa  
* crear acceso al catálogo desde la página principal  
* crear footer con datos de contacto y redes sociales  
* crear página o sección del catálogo  
* mostrar categorías visibles  
* mostrar productos visibles por categoría  
* mostrar imagen, nombre y descripción de cada producto  
* mostrar contenido solo cuando exista y esté habilitado  
* implementar buscador por nombre  
* diseñar navegación clara entre inicio, catálogo y contacto

## **Resultado esperado**

Los visitantes ya podrán entrar en la web y consultar el catálogo de forma básica.

**5\. Fase 3: detalle de producto y contacto**

Aquí se mejora la interacción del visitante con cada producto.

## **Tareas**

* crear ficha o vista de detalle de producto  
* mostrar imagen ampliada del producto  
* mostrar nombre, descripción y contenido  
* añadir botón de contacto por WhatsApp  
* preparar mensaje automático de WhatsApp  
* añadir acceso visible al teléfono  
* añadir acceso visible a Instagram  
* revisar experiencia móvil en la ficha de producto

## **Resultado esperado**

El usuario ya podrá consultar mejor cada producto y contactar fácilmente con la empresa.

# **6\. Fase 4: autenticación y panel administrador**

En esta fase comienza la parte privada del sistema.

## **Tareas**

* crear pantalla de login  
* proteger rutas del panel admin  
* implementar autenticación de administradores  
* crear layout del panel administrativo  
* crear panel principal simple  
* añadir navegación interna entre categorías y productos  
* asegurar acceso solo a usuarios autorizados

## **Resultado esperado**

Ya existirá una zona privada segura desde la que gestionar el catálogo.

# **7\. Fase 5: gestión de categorías**

Esta fase se centra en dar control administrativo sobre la organización del catálogo.

## **Tareas**

* crear listado de categorías en admin  
* crear formulario de nueva categoría  
* crear formulario de edición de categoría  
* permitir activar o desactivar categoría  
* permitir ocultar categoría  
* permitir eliminar categoría  
* permitir definir orden de visualización  
* validar nombres obligatorios  
* evitar duplicados si decides aplicarlo

## **Resultado esperado**

La administradora podrá mantener organizadas las categorías sin tocar código.

# **8\. Fase 6: gestión de productos**

Esta es una de las fases más importantes del proyecto.

## **Tareas**

* crear listado de productos en admin  
* crear formulario de alta de producto  
* crear formulario de edición de producto  
* seleccionar categoría del producto  
* subir imagen del producto  
* cambiar imagen existente  
* editar nombre y descripción  
* editar contenido si aplica  
* marcar mostrar\_contenido  
* marcar visible / oculto  
* marcar destacado / no destacado  
* permitir eliminar producto  
* añadir filtros en admin por categoría o visibilidad

## **Resultado esperado**

La administradora ya podrá mantener actualizado todo el catálogo desde el panel.

# **9\. Fase 7: adaptación móvil y mejora de usabilidad**

## **Tareas**

* revisar diseño responsive de la web pública  
* revisar diseño responsive del panel admin  
* simplificar formularios para móvil  
* mejorar botones, tamaños y navegación táctil  
* comprobar tiempo de carga de imágenes  
* optimizar visualización del catálogo desde teléfono  
* verificar que crear o editar productos desde móvil sea cómodo

## **Resultado esperado**

La web y el panel funcionarán de forma cómoda en el móvil, que es una necesidad clave del proyecto.

# **10\. Fase 8: carga de datos reales y pruebas**

Aquí el proyecto pasa de prueba técnica a uso real.

## **Tareas**

* definir categorías finales del negocio  
* cargar productos reales  
* subir imágenes reales  
* revisar descripciones  
* validar que todos los productos estén bien clasificados  
* probar búsqueda  
* probar botones de contacto  
* revisar categorías vacías u ocultas  
* hacer pruebas con tu tía usando su teléfono  
* recoger incidencias y mejoras

## **Resultado esperado**

El sistema ya podrá empezar a utilizarse con contenido real del negocio.

# **11\. Fase 9: mejoras posteriores**

Estas tareas no son prioritarias para la primera versión, pero sí interesantes para evoluciones futuras.

## **Tareas posibles**

* añadir productos destacados en portada  
* mejorar filtros del catálogo  
* añadir más imágenes por producto  
* añadir panel con métricas simples  
* registrar historial de cambios  
* implementar stock  
* incorporar precios internos  
* crear app móvil  
* integrar nuevas formas de contacto

# **12\. Priorización realista**

## **Prioridad alta**

* base de datos  
* catálogo público  
* buscador  
* contacto por WhatsApp  
* login admin  
* CRUD de categorías  
* CRUD de productos  
* responsive móvil

## **Prioridad media**

* productos destacados  
* mejoras visuales  
* filtros admin  
* orden manual de categorías

## **Prioridad baja**

* historial de cambios  
* métricas  
* múltiples imágenes  
* futuras ampliaciones de negocio

**13\. Orden recomendado de desarrollo real**

## **Primer bloque**

* proyecto base  
* base de datos  
* categorías  
* productos de prueba

## **Segundo bloque**

* página principal  
* catálogo  
* categorías  
* productos  
* buscador  
* contacto

## **Tercer bloque**

* login admin  
* panel admin  
* CRUD categorías  
* CRUD productos

## **Cuarto bloque**

* responsive móvil  
* pruebas reales  
* mejoras

# **14\. Versión MVP real**

* página principal  
* catálogo con categorías  
* productos con imagen y descripción  
* búsqueda  
* botón WhatsApp  
* login admin  
* gestión de categorías  
* gestión de productos  
* panel usable en móvil

