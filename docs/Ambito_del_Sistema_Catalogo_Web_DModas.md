**ÁMBITO DEL SISTEMA**

**Catálogo web D´Modas**

*Documento de definición de ámbito*  
*Metodología Métrica v3*

| Empresa | D´Modas |
| :---- | :---- |
| **Proyecto** | Catálogo web corporativo |
| **Tipo de sistema** | Sistema de consulta y administración de productos |
| **Versión del documento** | 1.0 |

# **1\. Introducción**

El presente documento tiene como finalidad definir el ámbito del sistema del catálogo web requerido por la empresa D´Modas, siguiendo el enfoque de la metodología Métrica v3. Su propósito es delimitar con claridad qué es el proyecto, qué necesidad cubre, a quién va dirigido, qué funcionalidades incorpora en esta primera fase y cuáles quedan expresamente fuera del alcance.

La correcta definición del ámbito permitirá disponer de una base sólida para el desarrollo posterior del sistema, evitando ambigüedades, desviaciones de alcance y expectativas poco realistas durante la construcción del producto digital.

# **2\. Descripción general del sistema**

El sistema consistirá en una aplicación web orientada a la consulta de productos comercializados por D´Modas. La plataforma mostrará un catálogo organizado por categorías, permitiendo al visitante navegar por los distintos tipos de artículos disponibles, visualizar una imagen representativa de cada producto y consultar información básica asociada, como el nombre y, en determinados casos, el contenido o capacidad del envase.

La web tendrá un carácter principalmente informativo y comercial. No funcionará como tienda online ni incluirá operaciones de compra, pago o reserva. Su misión será mejorar la presentación digital del negocio, facilitar la difusión del catálogo y servir como primer paso dentro de un proceso más amplio de digitalización.

# **3\. Objetivo del proyecto**

El objetivo principal del proyecto es ofrecer a la empresa una solución digital sencilla, clara y accesible que permita mostrar sus productos de manera ordenada a potenciales clientes, especialmente desde dispositivos móviles, reforzando así la presencia de la marca D´Modas y mejorando su capacidad de exposición comercial.

• Reunir en un único entorno digital los productos ofrecidos por la empresa.

• Facilitar al usuario la localización y consulta de productos mediante categorías.

• Mejorar la presentación visual del catálogo frente a clientes actuales y potenciales.

• Proporcionar una base tecnológica inicial sobre la que, en el futuro, puedan añadirse nuevas funcionalidades como gestión de stock o administración móvil.

# **4\. Problema o necesidad que cubre**

En la situación actual, la empresa D´Modas no dispone de un catálogo web que permita consultar de forma ordenada los productos que comercializa. Esta ausencia dificulta la difusión del inventario disponible, limita la visibilidad del negocio en entornos digitales y obliga a depender de medios menos estructurados para mostrar la oferta a los clientes.

Mediante este proyecto se cubrirá la necesidad de disponer de un escaparate digital accesible, organizado por categorías y preparado para mostrar los productos de forma clara. Además, el sistema constituirá la primera fase de un proceso progresivo de digitalización del negocio, cuyo alcance podrá ampliarse más adelante con herramientas de gestión interna.

# **5\. Alcance funcional de la primera versión**

La primera versión del sistema incluirá exclusivamente las funcionalidades necesarias para disponer de un catálogo web administrable. En concreto, el sistema contemplará lo siguiente:

• Visualización pública de productos organizados por categorías.

• Consulta del detalle básico de cada producto.

• Muestra de una imagen principal por producto.

• Visualización opcional del contenido o capacidad en aquellos artículos que lo requieran, como cremas o champús.

• Posibilidad de contacto con la empresa a través del medio que se determine en la web.

• Panel de administración para crear, editar, ocultar o mostrar productos y categorías.

# **6\. Límites del sistema**

Con el fin de mantener el proyecto dentro de un alcance realista, asumible y coherente con la fase actual de desarrollo, la aplicación no incluirá en esta primera etapa los siguientes elementos:

• Pasarela de pago online.

• Carrito de compra o proceso de pedido electrónico.

• Reserva de productos.

• Visualización de precios públicos.

• Chat interno o mensajería integrada.

• Funciones de red social, valoraciones o comentarios públicos.

• Gestión interna de compras y ventas.

• Control de stock avanzado.

• Facturación, informes de negocio o paneles analíticos.

# **7\. Usuarios del sistema**

Dentro del alcance definido se identifican dos tipos principales de usuario:

## **7.1 Usuario visitante**

Corresponde a cualquier persona interesada en consultar el catálogo web de D´Modas. Este usuario podrá navegar por las categorías, visualizar productos y contactar con la empresa, pero no tendrá permisos de edición ni acceso a funciones internas del sistema.

## **7.2 Usuario administrador**

Corresponde a la persona responsable de mantener actualizado el catálogo. Tendrá acceso al panel de administración para gestionar categorías y productos, subir o modificar imágenes y decidir qué elementos deben permanecer visibles en la web pública.

# **8\. Información gestionada por el sistema**

La información principal que manejará el sistema estará relacionada con las categorías y con los productos. Para cada producto se prevé almacenar, como mínimo, los siguientes datos: nombre, imagen principal, categoría asignada y estado de visibilidad. De forma opcional, algunos productos podrán incluir el dato de contenido o capacidad, por ejemplo 250 ml, 500 ml o 1 L.

No se gestionarán precios públicos ni información sensible de operaciones comerciales en esta primera versión, ya que dichos datos presentan variabilidad y no forman parte del objetivo inmediato del proyecto.

# **9\. Reglas generales del negocio**

| Código | Regla |
| ----- | :---- |
| RG-01 | La aplicación funcionará como catálogo web y no como tienda online. |
| RG-02 | Los precios no se mostrarán en la web pública. |
| RG-03 | Cada producto deberá estar asociado a una categoría. |
| RG-04 | Cada producto contará con una imagen principal. |
| RG-05 | El campo contenido será opcional y solo se mostrará cuando proceda. |
| RG-06 | Solo los productos marcados como visibles se mostrarán al público. |
| RG-07 | Solo los usuarios administradores podrán modificar productos y categorías. |
| RG-08 | La web deberá poder consultarse correctamente desde móvil y ordenador. |
| RG-09 | El panel de administración deberá ser usable desde un teléfono móvil. |
| RG-10 | El sistema deberá estar preparado para futuras ampliaciones funcionales. |

# **10\. Beneficios esperados**

La implantación del catálogo web permitirá a D´Modas mejorar la presentación digital de su oferta comercial, facilitar el acceso de los clientes a la información de los productos y reforzar la imagen de marca mediante una presencia más ordenada y profesional en internet.

Asimismo, el sistema sentará las bases para futuras fases de digitalización orientadas a la gestión interna del negocio, evitando partir de cero cuando se desee evolucionar hacia funcionalidades más avanzadas.

# **11\. Restricciones y consideraciones**

El desarrollo del sistema deberá plantearse de forma progresiva, priorizando la simplicidad, la facilidad de uso y la mantenibilidad. Dado que se trata de la primera fase del proceso de digitalización, la solución deberá centrarse en resolver la necesidad principal sin añadir complejidad innecesaria.

Además, al tratarse de un catálogo orientado a consulta pública, la información expuesta deberá estar cuidadosamente seleccionada y mantenerse actualizada desde el panel administrativo. La organización por categorías será especialmente relevante, ya que la empresa cuenta con aproximadamente cien productos diferentes.

# **12\. Criterios de éxito de la versión 1**

• Que los productos puedan consultarse de forma clara y ordenada.

• Que la navegación por categorías resulte sencilla para el usuario.

• Que la empresa pueda actualizar el catálogo sin necesidad de modificar código.

• Que la web funcione correctamente en dispositivos móviles.

• Que la solución sirva como base para futuras ampliaciones del sistema.

# **13\. Conclusión**

En definitiva, el sistema propuesto para D´Modas se concibe como un catálogo web administrable, centrado en la consulta organizada de productos y en la mejora de la presencia digital de la empresa. El presente documento delimita su ámbito funcional inicial, establece sus restricciones y fija una base clara para continuar con las siguientes fases de análisis, diseño y desarrollo del proyecto.