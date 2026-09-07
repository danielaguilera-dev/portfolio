# Aviso de Privacidad Integral y Política de Privacidad
**Aplicación Móvil: Specere (Android)**  
*Última actualización: 7 de septiembre de 2026*  
*Marco Jurídico: Ley Federal de Protección de Datos Personales en Posesión de los Particulares (Nueva Ley DOF 20-03-2025, reforma DOF 14-11-2025)*  
*Jurisdicción: Estados Unidos Mexicanos (México)*

---

## 1. Identidad y Domicilio del Responsable y del Departamento de Datos Personales

El presente Aviso de Privacidad Integral y Política de Privacidad (en adelante, la **"Política"**) regula el tratamiento legítimo, controlado e informado de los datos personales recabados a través de la aplicación móvil **Specere** para Android (en adelante, la **"Aplicación"**), en cumplimiento estricto con la **Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)**, su Reglamento y las directrices de la sección de Seguridad de Datos (*Data Safety*) de Google Play Store.

* **Responsable del Tratamiento:** Flip and Flop Team (en lo sucesivo, el **"Responsable"**).
* **Persona o Departamento de Datos Personales designado (Art. 29 de la LFPDPPP):** Departamento de Privacidad y Protección de Datos - Flip and Flop Team.
* **Domicilio y Canal Oficial de Atención Digital:** Correo electrónico: [`flipandflopteam@gmail.com`](mailto:flipandflopteam@gmail.com).
* **Portal Oficial de la Política:** [`https://daniagsan.vercel.app/specere/policies_privacy`](https://daniagsan.vercel.app/specere/policies_privacy)

---

## 2. Datos Personales Sometidos a Tratamiento

De conformidad con el **Artículo 15, Fracción II de la LFPDPPP**, se hace constar de manera pormenorizada las categorías de datos personales recabadas para el funcionamiento de la Aplicación:

### A. Datos de Identificación y Autenticación
* **Correo electrónico:** Utilizado como identificador unívoco de la cuenta del usuario.
* **Credenciales de acceso:** Contraseña protegida mediante funciones criptográficas de dispersión (*hash*) seguras y tokens de sesión firmados (JSON Web Tokens - JWT) gestionados a través del servicio Supabase Auth.
* **Identificador de Usuario (`user_id`):** Clave numérica/alfanumérica interna para asociar tickets, artículos y listas de compras del usuario.

### B. Datos de Comprobantes de Compra (Tickets y Facturas Físicas)
* **Imágenes de comprobantes:** Fotografías o escaneos de tickets de compra tomados por el usuario mediante la cámara integrada o el escáner de documentos del dispositivo.
* **Datos comerciales y fiscales del emisor del comprobante:** Nombre o razón social de la tienda, sucursal, domicilio fiscal/comercial, **Registro Federal de Contribuyentes (RFC)** del comercio y régimen fiscal impresos en el recibo.
* **Datos de la transacción mercantil:** Fecha y hora de compra, folio de control de caja o número de operación.
* **Detalle de productos y precios:** Código de barras / identificador del producto (SKU/EAN), descripción comercial, marca, categoría del producto, unidad de medida, cantidad de unidades, precio de lista regular, precio en promoción o descuento aplicado y total liquidado.

### C. Datos Técnicos y Permisos del Dispositivo Android
* **Permiso de Cámara (`android.permission.CAMERA`):** Solicitado en tiempo de ejecución (*runtime permission*) únicamente cuando el usuario decide capturar un ticket de compra. No se capturan imágenes de rostros ni video en segundo plano.
* **Permiso de Red (`android.permission.INTERNET`):** Empleado exclusivamente para sincronizar datos con el backend mediante conexiones seguras cifradas.
* **Almacenamiento Local Seguro:** Base de datos SQLite interna (*Room Database*) para permitir funcionalidad fuera de línea (*offline*), y almacenamiento de llaves/sesión mediante `EncryptedSharedPreferences` (*Android Keystore*).

### D. Declaración Expresa sobre Datos Sensibles, Financieros y Patrimoniales (Artículos 7 y 8 de la LFPDPPP)
* **Datos Sensibles:** La Aplicación **NO** recaba ni trata bajo ninguna circunstancia datos personales sensibles (origen étnico, estado de salud presente o futuro, información genética, creencias religiosas, opiniones políticas o preferencia sexual).
* **Datos Financieros/Bancarios:** La Aplicación **NO** recaba ni almacena números completos de tarjetas de crédito o débito, fechas de vencimiento, ni códigos de seguridad (CVV/CVC). En caso de que el ticket físico emitido por el supermercado o comercio muestre los últimos cuatro dígitos de un método de pago enmascarado por el propio establecimiento, dicho dato no es procesado ni utilizado para cobro alguno.

---

## 3. Finalidades del Tratamiento de Datos Personales

En cumplimiento con el **Artículo 15, Fracción III de la LFPDPPP**, se distinguen las finalidades que dan origen y son necesarias para la relación jurídica, de aquellas accesorias:

### Finalidades Primarias (Necesarias para la Prestación del Servicio)
1. Gestionar el registro de la cuenta, autenticación de identidad, control de sesiones y soporte técnico.
2. Procesar y digitalizar imágenes de tickets de compra mediante reconocimiento óptico de caracteres (**OCR**) en el dispositivo y modelos de inteligencia artificial en la nube.
3. Estructurar y catalogar los artículos, precios y tiendas para alimentar el motor de comparación de precios en el mercado mexicano.
4. Sincronizar el catálogo de artículos favoritos, historial de compras y comprobantes guardados por el usuario.
5. Garantizar la seguridad técnica, prevención de fraudes y disponibilidad de la infraestructura de la Aplicación.

### Finalidades Secundarias (No Necesarias para el Servicio Principal)
1. Generar estadísticas de consumo agregadas, estudios analíticos y métricas sobre la evolución y variabilidad de precios en México, mediando siempre un proceso previo de **disociación y anonimización irreversible (Art. 2, Fracción IX y Art. 9, Fracción III de la LFPDPPP)**.
2. Optimizar los algoritmos de detección visual y entrenamiento de extracción de comprobantes de compra.

> **Mecanismo para manifestar la negativa para finalidades secundarias (Art. 15, Fracción IV):**  
> En caso de no autorizar el uso de sus datos para las finalidades secundarias descritas, el titular puede manifestar su negativa en cualquier momento mediante correo electrónico dirigido a `flipandflopteam@gmail.com` con el asunto *"Negativa a Finalidades Secundarias"*. La negativa para el uso de finalidades secundarias no será motivo para negarle la prestación de los servicios primarios de la Aplicación.

---

## 4. Opciones y Medios para Limitar el Uso o Divulgación de los Datos (Art. 15, Fracción IV)

El titular tiene la facultad de limitar el tratamiento de sus datos personales a través de los siguientes mecanismos puestos a su disposición por el Responsable:
1. **Lista de Exclusión Interna de Specere:** Solicitar por correo electrónico su registro en nuestra lista de exclusión para que sus datos no sean considerados en análisis o estudios agregados internos.
2. **Revocación de Permisos de Dispositivo:** En cualquier momento, el usuario puede deshabilitar el permiso de Cámara desde el menú de *Ajustes > Aplicaciones > Specere > Permisos* en su sistema operativo Android.
3. **Cierre de Sesión y Eliminación Local:** El usuario puede cerrar sesión en la aplicación para eliminar los tokens en memoria o borrar la memoria caché y datos de almacenamiento local desde la configuración del dispositivo.

---

## 5. Medios, Mecanismos y Procedimiento para Ejercer los Derechos ARCO (Art. 15 Fracción V, Arts. 21 al 34 de la LFPDPPP)

Todo titular de datos personales (o su representante legal debidamente acreditado) tiene el derecho inalienable de acceder, rectificar, cancelar u oponerse al tratamiento de sus datos personales (**Derechos ARCO**), o de revocar el consentimiento previamente otorgado.

### A. Requisitos de la Solicitud (Artículo 28 de la LFPDPPP)
La solicitud deberá enviarse por correo electrónico a: **`flipandflopteam@gmail.com`** y deberá contener y acompañar:
1. **Nombre del titular** y correo electrónico registrado en la Aplicación para oír y recibir notificaciones.
2. **Acreditación de identidad:** Copia legible de identificación oficial vigente (INE, Pasaporte, Cédula Profesional) o, en caso de actuar a través de representante legal, carta poder simple firmada ante dos testigos con copia de identificaciones de los intervinientes.
3. **Descripción clara y precisa:** Especificación de los datos personales respecto de los que busca ejercer alguno de los derechos ARCO (salvo tratándose de acceso general).
4. **Derecho que se pretende ejercer:** Indicar con claridad si se trata de Acceso, Rectificación (aportando la documentación probatoria del cambio solicitado, conforme al Art. 30), Cancelación (solicitud de borrado y bloqueo) u Oposición (especificando la causa legítima, Art. 26).
5. Cualquier otro elemento que facilite la localización de los datos personales.

### B. Plazos y Términos de Respuesta (Artículo 31 de la LFPDPPP)
* **Plazo de determinación:** El Responsable comunicará al titular en un plazo máximo de **veinte (20) días hábiles**, contados desde la fecha de recepción de la solicitud, la determinación adoptada.
* **Plazo de cumplimiento:** Si la solicitud resulta procedente, se hará efectiva dentro de los **quince (15) días hábiles** siguientes a la fecha en que se notifique la respuesta.
* **Prórroga legal:** Los plazos referidos podrán ser ampliados una sola vez por un periodo igual, siempre y cuando así lo justifiquen las circunstancias del caso (Art. 31, párrafo segundo).
* **Gratuidad (Artículo 34):** El ejercicio de los derechos ARCO es completamente gratuito. La información solicitada se entregará vía electrónica sin costo alguno para el titular.

### C. Procedimiento de Cancelación, Bloqueo y Eliminación Total de Cuenta (Artículos 10 y 24 de la LFPDPPP y Políticas de Google Play)
1. **Periodo de Bloqueo:** La solicitud de cancelación o eliminación de cuenta dará lugar a un periodo de bloqueo temporal, durante el cual los datos no podrán ser objeto de tratamiento alguno salvo para la determinación de posibles responsabilidades legales derivadas del servicio (Art. 24).
2. **Supresión Definitiva:** Cumplido el periodo de bloqueo, se procederá a la supresión definitiva de los identificadores personales y registros directos en la base de datos de Supabase.
3. **Anonimización comunitaria:** Para no romper el historial de precios comunitarios en beneficio de los usuarios en México, los registros de precios cargados quedarán completamente desvinculados de la identidad del usuario mediante técnicas de disociación irreversible.

---

## 6. Transferencias de Datos Personales (Artículos 35 y 36 de la LFPDPPP)

El Responsable comunica que los datos personales recabados **NO son vendidos, cedidos ni transferidos con fines publicitarios a terceros ajenos a la prestación del servicio**.

### Transferencias que NO requieren consentimiento del titular (Artículo 36, Fracción VII):
Para la operación técnica de la Aplicación, se realizan transmisiones hacia encargados y proveedores de infraestructura en la nube, encuadradas en el **Artículo 36, Fracción VII de la LFPDPPP**, por ser precisas para el mantenimiento o cumplimiento de la relación jurídica contractual entre el Responsable y el titular:

| Encargado / Proveedor | Finalidad | Ubicación | Salvaguardas de Seguridad |
|---|---|---|---|
| **Supabase Inc.** | Proveedor de backend: Base de datos relacional (PostgreSQL), autenticación de usuarios (GoTrue) y alojamiento de Cloud Functions. | Estados Unidos / Centros de datos globales | Cifrado TLS 1.3 en tránsito, cifrado AES-256 en reposo, políticas de acceso seguro a nivel de fila (*Row Level Security*). |
| **Google LLC (ML Kit / Gemini API)** | Procesamiento de reconocimiento óptico de caracteres en el dispositivo y extracción semántica estructurada de comprobantes mediante llamadas seguras a la API. | En dispositivo y servidores Google Cloud | Procesamiento efímero de imágenes bajo acuerdos de protección de datos (DPA), sin reutilización comercial. |

*Todos los receptores de datos asumen contractualmente las mismas obligaciones de confidencialidad y protección que corresponden al Responsable (Art. 35).*

---

## 7. Medidas de Seguridad y Notificación Inmediata de Vulneraciones (Artículos 18, 19 y 20 de la LFPDPPP)

En cumplimiento con los **Artículos 18 y 20 de la LFPDPPP**, el Responsable mantiene medidas de seguridad administrativas, técnicas y físicas que permiten proteger los datos personales contra daño, pérdida, alteración, destrucción o el uso, acceso o tratamiento no autorizado:
* Conexiones forzadas sobre protocolos criptográficos seguros **HTTPS/TLS**.
* Separación de privilegios de acceso y políticas de seguridad a nivel de base de datos (*Row Level Security*).
* Cifrado en el dispositivo móvil utilizando las directrices de seguridad de Android (*Keystore / EncryptedSharedPreferences*).
* **Deber de Notificación de Vulneraciones (Artículo 19):** En caso de que llegara a ocurrir una vulneración de seguridad que afecte de forma significativa los derechos patrimoniales o morales de las personas titulares, el Responsable notificará de forma inmediata a los titulares afectados para que puedan tomar las medidas correspondientes.

---

## 8. Procedimiento y Medios para Comunicar Modificaciones al Aviso (Art. 15, Fracción VI)

El presente aviso de privacidad puede sufrir modificaciones, cambios o actualizaciones derivadas de nuevos requerimientos normativos emitidos por las autoridades mexicanas, de directrices de Google Play Store o de nuevas funcionalidades en la Aplicación.

El Responsable mantendrá informados a los usuarios de cualquier modificación a través de los siguientes canales:
1. Publicación permanente del texto actualizado en la dirección web: [`https://daniagsan.vercel.app/POLITICA_DE_PRIVACIDAD_SPECERE.md`](https://daniagsan.vercel.app/POLITICA_DE_PRIVACIDAD_SPECERE.md) (o [`https://daniagsan.vercel.app/PRIVACY_POLICY.md`](https://daniagsan.vercel.app/PRIVACY_POLICY.md)).
2. Notificación visible dentro de la Aplicación en la pantalla de inicio o ajustes cuando ocurran cambios sustanciales a las finalidades originarias del tratamiento.

---

## 9. Autoridad Garante en Materia de Protección de Datos Personales en México

En apego al marco constitucional y legal vigente en los Estados Unidos Mexicanos (derivado del Decreto de simplificación orgánica y la **Nueva Ley Federal de Protección de Datos Personales en Posesión de los Particulares publicada en el Diario Oficial de la Federación el 20 de marzo de 2025 y reformada el 14 de noviembre de 2025**), las facultades de vigilancia, sustanciación del procedimiento de protección de derechos y de verificación en posesión de particulares son ejercidas por la **Secretaría Anticorrupción y Buen Gobierno** (Capítulo VII, Arts. 38, 39 y 40 de la LFPDPPP).

Si el titular considera que su derecho a la protección de datos personales ha sido lesionado o no ha recibido respuesta oportuna a su solicitud ARCO, podrá interponer la solicitud de protección de datos ante la **Secretaría Anticorrupción y Buen Gobierno** dentro de los plazos y términos previstos en los Artículos 40 y 41 de la LFPDPPP.

---

## 10. Consentimiento del Titular (Artículo 7 de la LFPDPPP)

Al registrarse y utilizar la aplicación **Specere**, el titular manifiesta haber leído, entendido y aceptado los términos del presente Aviso de Privacidad Integral. El consentimiento para el tratamiento de los datos personales requeridos para las finalidades primarias se entiende otorgado de forma expresa y voluntaria al crear una cuenta e ingresar sus credenciales en la Aplicación.
