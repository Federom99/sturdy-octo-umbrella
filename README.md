Desafío de código para ingeniero senior de front-end (React) - Job5598
Evaluación de la descripción del puesto
Esta es una descripción de puesto de TI válida para un Ingeniero Front-End Senior especializado en React con una profunda integración con los servicios de Microsoft Azure y capacidades de IA. El puesto implica claramente desarrollo de software, arquitectura front-end e integración en la nube, lo que requiere un reto de programación para evaluar eficazmente las habilidades técnicas del candidato.

Desafío de código
Título del desafío:
Cree un panel de React con la integración de Azure Cognitive Services y Redux State Management

Descripción del desafío:
Tiene la tarea de crear un panel de React simplificado que demuestre las siguientes habilidades principales de la descripción del trabajo:

Diseño de componentes React y gestión de estados usando Redux.

Integración con un servicio de IA externo (simular Azure Cognitive Services).

Interfaz de usuario responsiva que utiliza componentes Material-UI.

Representación de datos teniendo en cuenta el rendimiento.

Consideraciones de accesibilidad (cumplimiento básico de WCAG).

Obtener y mostrar datos de una API RESTful.

Requisitos:
Diseño del tablero:
Cree un panel interactivo con Material-UI que contenga:

Un encabezado con el título de la aplicación.

Un área de contenido principal con dos secciones, una al lado de la otra en la versión de escritorio y apiladas en la versión móvil:

Panel de análisis de texto: un cuadro de entrada de texto donde los usuarios pueden ingresar texto.

Panel de resultados del análisis: muestra el resultado del análisis de sentimiento del texto ingresado.

Gestión del Estado:
Utilice Redux para administrar el estado del texto de entrada y el resultado del análisis.

Integración de IA (Servicio Cognitivo de Azure simulado):
Cuando el usuario envía texto, llame a una API de análisis de sentimiento simulado (detalles a continuación) para obtener el puntaje de sentimiento y mostrarlo en el Panel de resultados del análisis.

Actuación:

Elimina el rebote de la llamada API para que solo se active 500 ms después de que el usuario deje de escribir.

Mostrar un indicador de carga mientras se espera la respuesta de la API.

Accesibilidad:

Asegúrese de que todos los elementos interactivos sean accesibles mediante el teclado.

Utilice atributos HTML semánticos y ARIA cuando sea apropiado.

Detalles de la API (servicio simulado):
Utilice la API pública gratuita en Text-Processing Sentiment API o simule con el siguiente punto final: POST https://api.example.com/sentiment Cuerpo: { "text": "<user input>" } Respuesta: { "label": "pos" | "neg" | "neutral", "probability": { "pos": 0.7, "neg": 0.1, "neutral": 0.2 } } Dado que la API anterior está obsoleta, para el entorno en vivo, los candidatos pueden simular esta API usando una función local simple o usar una API de sentimiento gratuita como:

[API de análisis de sentimientos de ParallelDots (nivel gratuito)]( https://www.paralleldots.com/text-analysis-apis# sentiment)

API de análisis de sentimientos de Twinword (versión gratuita)

Nota: Para el entorno de codificación en vivo, los candidatos pueden simular la llamada API con un setTimeout y un resultado de sentimiento aleatorio.

Entregables:
Aplicación React con configuración de tienda Redux.

Componentes Material-UI para diseño y estilo.

Llamada API sin rebotes para obtener información sobre el sentimiento.

Mostrar etiqueta de sentimiento y puntuación de confianza.

Indicador de carga durante la llamada API.

Funciones de accesibilidad como se describe.

Restricciones:
Utilice React (se prefieren componentes funcionales con ganchos).

Utilice Redux (se prefiere Redux Toolkit por razones de brevedad).

Utilice Material-UI v4 o v5.

No requiere desarrollo de backend; las llamadas API pueden simularse.

El desafío debería poder resolverse en 30 minutos.

Tecnologías relevantes para el desafío
React (ganchos, componentes funcionales)

Redux (Kit de herramientas Redux)

Material-UI (MUI)

JavaScript (ES6+)

Integración de API REST (simulada)

Accesibilidad (conceptos básicos de WCAG)

Antirrebote (por ejemplo, antirrebote de lodash o implementación personalizada)

Recursos externos
Documentación de Material-UI

Documentación del kit de herramientas Redux

[API de sentimiento de ParallelDots]( https://www.paralleldots.com/text-analysis-apis# sentimiento) (opcional para la API real)

[Antirrebote de Lodash]( https://lodash.com/docs/4.17.15# antirrebote) (opcional)