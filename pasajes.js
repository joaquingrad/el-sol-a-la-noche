// EL CONTENIDO DEL JUEGO. Cada pasaje es una ficha:
//   imagen, sonido: el archivo que se ve y el que suena
//   demora: segundos hasta que aparecen los links (si no está, aparecen enseguida)
//   texto:  lo que se lee, entre comillas invertidas ` `. Adentro del texto:
//     [[Salir]]                  link al pasaje "Salir"
//     [[hisopos->el nene]]       link que dice "hisopos" y lleva a "el nene"
//     {escribir: deseo}          caja donde escribe el jugador; se guarda como "deseo"
//     {deseo}                    muestra lo que escribió

// El comienzo: tres golpes con tres imágenes, y después la melodía.
// "melodia" es el segundo exacto en que entra.
const COMIENZO = { archivo: "media/comienzo.mp4", melodia: 3.93 };

const PASAJES = {

  "Pesadilla": {
    video: true,
    centrado: true,             // el link va solo, en el centro de la pantalla
    demora: COMIENZO.melodia,   // aparece cuando entra la melodía
    texto: `[[Te despertás]]`
  },

  "Te despertás": {
    imagen: "media/te-despertas.png",
    sonido: "media/te-despertas.mp3",
    texto: `El sol entra por la ventana,
hay una suave brisa que mueve las ramas
de los árboles y las hace crujir.
Sentís el calor en la cara.
[[Cerrar la cortina]]
[[Cerrar los ojos]]`
  },

  "Cerrar la cortina": {
    sonido: "media/ambiente1.mp3",
    texto: `Tus ojos se acostumbran a la luz, mirás tu pieza.
Es un intento de cama sobre un colchón que descansa en el piso,
una mesita de luz a su costado y una silla con ropa.
¿Qué sentís?
{escribir: emocion}

[[Tomar café]]
[[Ir al baño]]
[[Salir de casa]]`
  },

  "Cerrar los ojos": {
    sonido: "media/ambiente1.mp3",
    demora: 3,
    texto: `Ya no hay sol en la ventana, el ruido de una moto pasa y te despierta.
Ves el reloj, faltan 40 minutos para ir a trabajar.
¿Qué sentís?
{escribir: emocion}
[[Salir de casa]]`
  },

  "Salir de casa": {
    imagen: "media/imgur/T88zn9t.jpeg",
    sonido: "media/pasaje-7-salir-de-casa.mp3",
    texto: `Debajo de la puerta hay una nota. Está mojada.
No podés terminar de leer la carta, el perro de afuera meó la dedicatoria.
[[Salir]]`
  },

  "Tomar café": {
    imagen: "media/imgur/BPVA1CN.jpeg",
    sonido: "media/pasaje-6-tomar-cafe.mp3",
    texto: `Te quedó algo de ayer.
Lo calentás en el microondas.
Seguís un poco dormido, el sonido del aparato te relaja
y el movimiento circular de la taza te hipnotiza.
[[Ir al baño]]
[[Salir de casa]]`
  },

  "Ir al baño": {
    imagen: "media/imgur/b7rDSF7.jpeg",
    sonido: "media/pasaje-5-ir-al-bano.mp3",
    texto: `Te encontrás en el espejo,
te ves cansado.

[[Tomar café]]
[[Salir de casa]]`
  },

  "Salir": {
    imagen: "media/imgur/Oueiwc7.png",
    sonido: "media/pasaje-8-salir.mp3",
    texto: `Todos están terminando el día menos vos.
[[Agarrar la bici]]`
  },

  "Agarrar la bici": {
    imagen: "media/imgur/iZAkIga.png",
    sonido: "media/pasaje-9-agarrar-la-bici.mp3",
    texto: `Vas al trabajo y esquivás a los perros.
Los que siempre te esperan en la misma esquina.
Algunas personas ya vuelven a sus casas.


[[Llegás a la estación de servicio]]`
  },

  "Llegás a la estación de servicio": {
    imagen: "media/imgur/vLDgO7T.png",
    sonido: "media/pasaje-10-llegas-a-la-estacion.mp3",
    texto: `Ves a tu compañero Edu.
[[Saludar]]`
  },

  "Saludar": {
    imagen: "media/imgur/vLDgO7T.png",
    sonido: "media/pasaje-11-saludar.mp3",
    texto: `-“Qué bueno que llegaste, estoy muy cansado. Todo el día con lo del techo”
[[¿Del cuarto del fondo?]]
[[Qué pena, Edu, yo voy entrando]]`
  },

  "¿Del cuarto del fondo?": {
    imagen: "media/imgur/vLDgO7T.png",
    sonido: "media/pasaje-12.mp3",
    texto: `- “Y, todavía no está la escalera, pero me dijeron que para hoy la tenían. ¿Vos después podrías ir a Guarda Vieja a buscarla en la chata?”
[[- “Dale”]]`
  },

  "Qué pena, Edu, yo voy entrando": {
    imagen: "media/imgur/vLDgO7T.png",
    sonido: "media/pasaje-13-dale.mp3",
    texto: `Edu: Ah, otra cosa, voy a tener que buscar la escalera en Guarda Vieja, te dejo las llaves de la chata.
[[-“Bueno.”->Estación de servicio]]`
  },

  "- “Dale”": {
    imagen: "media/imgur/vLDgO7T.png",
    sonido: "media/pasaje-13-dale.mp3",
    texto: `-“Gracias, che, qué bueno tenerte por acá.”
Edu da media vuelta  y camina unos pasos. Se detiene y mira el cielo por un momento.
-“Estuve todo el día adentro
y recién me doy cuenta
[[qué linda está la tarde.”]]`
  },

  "qué linda está la tarde.”": {
    imagen: "media/imgur/IYGoKHp.png",
    sonido: "media/pasaje-14-que-linda-esta-la-tarde.mp3",
    texto: `Notás los últimos rayos de sol que se posan sobre el cartel de la estación que dice:
[[“Don Antonio”->Estación de servicio]]`
  },

  "Estación de servicio": {
    imagen: "media/imgur/3u7P96k.jpeg",
    sonido: "media/pasaje-16.mp3",
    texto: `Estás en el mostrador, un niño da vueltas y vueltas sobre la misma góndola.
Se escucha el noticiero de fondo.
Los padres se acercan y dejan unas cosas en el mostrador.
[[Un sándwich de jamón y queso->el nene]]
[[Dos litros de lavandina->el nene]]
[[Hisopos->el nene]]`
  },

  "el nene": {
    imagen: "media/imgur/xV3M6Wb.png",
    sonido: "media/ambiente1.mp3",
    texto: `El nene se acerca al padre y le dice un secreto.
Agrega una bolsa de gomitas.
Hacés la cuenta, les das el ticket.
Pagan, hacen el ticket un bollo y se van.
[[Levantar el bollo]]`
  },

  "Levantar el bollo": {
    imagen: "media/imgur/tSIlPS7.jpeg",
    sonido: "media/pasaje-17.mp3",
    texto: `Bajás la vista y ves una nota
al lado de las llaves de la camioneta.


[[Ir a Guarda Vieja]]
[[Ir a comprar foco]]`
  },

  "Ir a Guarda Vieja": {
    imagen: "media/imgur/igSsYhK.png",
    sonido: "media/pasaje-20-ir-a-guardia-vieja.mp3",
    texto: `Vas en la camioneta con la ventana baja, escuchando la radio. El viento te da en la cara. Ya es de noche, empieza a sonar tu canción favorita.

[[Bajar de la camioneta]]`
  },

  "Bajar de la camioneta": {
    imagen: "media/imgur/XaSoWJd.png",
    sonido: "media/pasaje-21-bajar-de-la-camioneta.mp3",
    texto: `Llegás a la fábrica abandonada. Ves a un grupo de pibes reunidos en la puerta.
Hay un rastro de pasto pisado que lleva a donde están ellos. Toman mate y hablan fuerte.

[[Saludar de lejos]]
[[Acercarte y presentarte]]`
  },

  "Saludar de lejos": {
    imagen: "media/imgur/sQrQb2l.png",
    sonido: "media/pasaje-22.mp3",
    texto: `Uno de ellos, el más grande, se acerca lentamente rengueando. Tiene una remera blanca y percudida, el pelo sudado.
Mientras camina hacia vos, grita:
- ¡¿Felipe?! Nos avisó Edu que venías.

[[- Vine a buscar la escalera, ¿está lista?]]
[[- ¿Cómo es tu nombre?]]`
  },

  "Acercarte y presentarte": {
    imagen: "media/imgur/sQrQb2l.png",
    sonido: "media/pasaje-23.mp3",
    texto: `Caminás hasta la puerta.
Uno de ellos, el más grande, se acerca lentamente rengueando. Tiene una remera blanca y percudida.
Mientras camina hacia vos, grita:
- ¡¿Felipe?! Nos avisó Edu que venías.

[[- Vine a buscar la escalera, ¿está lista?]]
[[- ¿Cómo es tu nombre?]]`
  },

  "- Vine a buscar la escalera, ¿está lista?": {
    imagen: "media/imgur/sQrQb2l.png",
    sonido: "media/fabrica.mp3",
    texto: `- Ahhh, sí, la escalera, ya está arreglada.
[[- ¿Cómo es tu nombre?]]`
  },

  "- ¿Cómo es tu nombre?": {
    imagen: "media/imgur/sQrQb2l.png",
    sonido: "media/fabrica.mp3",
    texto: `- “Soy Lucas, un gusto.
Che, vos que sos nuevo,
¿querés pasarte a la noche?
Nos vamos a juntar con unos amigos.”

[[-“Me gustaría, pero no puedo, tengo que trabajar.”]]`
  },

  "-“Me gustaría, pero no puedo, tengo que trabajar.”": {
    imagen: "media/imgur/n4AFv0t.png",
    sonido: ["media/fabrica2.mp3", "media/pasaje-23.mp3"],
    texto: `Volvés a la camioneta.
[[Ir a comprar foco]]
[[Volver a la estación.]]`
  },

  "Ir a comprar foco": {
    imagen: "media/imgur/GifgDT1.png",
    sonido: "media/pasaje-28.mp3",
    texto: `Llegás a la ferretería, al fondo del local, en la oscuridad,
ves el brillo de la punta de un cigarrillo que se aviva con cada pitada.
Un señor muy mayor y sombrío se levanta de una silla, a paso lento sale de las profundidades. Con mala cara y su dedo escuálido te indica un cartel.

[[Pedir foco]]`
  },

  "Volver a la estación.": {
    imagen: "media/imgur/tuCDs0a.png",
    sonido: "media/pasaje-26-camioneta.mp3",
    texto: `La puerta está ligeramente abierta y la campana que cuelga del marco todavía se balancea.

No hay nadie adentro, seguro fue el viento.
Un auto viejo frena muy cerca de la puerta.

[[Saludarlo]]`
  },

  "Pedir foco": {
    sonido: "media/pasaje-29.mp3",
    texto: `El señor se retira por unos momentos.
Pegada a la caja registradora hay una pequeña libreta.
En la parte superior se imprime “El Mundo de las Cosas”, debajo una frase sin terminar.
Al lado una lapicera, la agarrás rápidamente y escribís:

“Si este es el mundo de las cosas,
{escribir: cosas}”
El señor vuelve con el foco y te cobra.

[[Pagar]]`
  },

  "Pagar": {
    imagen: "media/imgur/oiP5eyI.png",
    sonido: "media/pasaje-30.mp3",
    texto: `Otra vez en la estación de servicio, vas hacia el cuarto del fondo.

Agarrás la escalera y te subís para arreglar la madera del techo.

Un viento frío entra por la ventana.

[[Mirar por la ventana]]`
  },

  "Mirar por la ventana": {
    imagen: "media/imgur/AmAIdgy.png",
    sonido: "media/pasaje-31-mirar-ventana.mp3",
    texto: `Ves a Edu subirse a su camioneta vieja.

Se aleja del poste donde antes solía indicar el nombre del pueblo “Jauré” dirigiéndose hacia las luces del pueblo.

[[Salir a fumar]]`
  },

  "Salir a fumar": {
    imagen: "media/imgur/Ig8hep0.png",
    sonido: "media/pasaje-32.mp3",
    texto: `En ese mismo lugar estás fumando un cigarrillo.
Hace una hora y media que no entra nadie al local.
Como otras veces observás el poste repleto de mensajes tallados, abandonados en el tiempo.
Notás algo nuevo: un pequeño papel incrustado en una grieta de la madera.

[[Examinar]]`
  },

  "Examinar": {
    imagen: "media/imgur/mj4ZtNY.png",
    sonido: "media/pasaje-33-pero.mp3",
    texto: `Es uno de esos poemas que vienen en los chocolatines,

“Malos sueños he tenido,
que te habías ido soñé.
Menos mal que al despertarme,
a mi lado te encontré.”

Detrás del poema hay una fecha, la misma de hoy pero de hace años atrás.

Un jadeo constante llama tu atención.
Es un perro tan negro como el asfalto.
Tardás en notarlo, pero lo reconocés,
es de la jauría que te espera en esa esquina todas las mañanas.

El perro da media vuelta, antes de perderse en el pasto alto otra vez te mira.
Quiere que lo sigas.


[[Seguirlo]]
[[Ignorarlo]]`
  },

  "Ignorarlo": {
    imagen: "media/imgur/Ig8hep0.png",
    sonido: "media/pasaje-36-ignorar.mp3",
    texto: `Terminás tu cigarrillo, el perro se mezcla con el paisaje y desaparece.
El sonido distante de la campana te advierte que alguien entró en la estación.

Apagás tu pucho en la suela de tu zapato.


[[Volver a la estación.]]`
  },

  "Seguirlo": {
    imagen: "media/imgur/738f7mt.jpeg",
    sonido: "media/pasaje-34.mp3",
    texto: `El perro te guía hasta una madriguera en el costado de la ruta, a pocos metros de la estación.
Salen de ahí dos cachorros que vienen a saludarte alegremente.
Te prometés traerles comida cuando puedas.
Ves a lo lejos un auto viejo, reduce su velocidad y frena al lado tuyo.
[[Saludarlo]]`
  },

  "Saludarlo": {
    imagen: "media/imgur/ucXLrTl.png",
    sonido: "media/pasaje-38.mp3",
    texto: `Bajan la ventanilla: es Lucas con un amigo.
-¡Eehh, Felipe! ¿Vamos a dar una vuelta?
Te das cuenta de que ya es hora de finalizar el turno, así que aceptás.
[[Subir al auto]]`
  },

  "Subir al auto": {
    imagen: "media/imgur/7xUkaht.png",
    sonido: "media/autonoche.mp3",
    texto: `Del vidrio retrovisor cuelga un pino verde,
al lado de la radio del auto, pegado con una cinta amarillenta,
hay una estampita del Gauchito Gil.

La ruta está vacía, Lucas está un poco borracho,
va rápido.
Dobla bruscamente por un sendero al costado de la calle,
hace unos metros más y frena.
Bajan del auto, no hay nada más que árboles.
Lucas te llama:
-“¡Por acá, Feli!”

[[Bajar]]`
  },

  "Bajar": {
    imagen: "media/imgur/NmFpLBg.jpeg",
    sonido: "media/pasaje-39.mp3",
    demora: 3,
    texto: `Los pibes señalan con la linterna un espacio entre los árboles
casi imperceptible.
Atraviesan los matorrales hasta llegar a un páramo,
caminan hasta el punto más alto.
Se acuestan en el pasto, el cielo está bañado de estrellas.



[[Sentís el silencio]]`
  },

  "Sentís el silencio": {
    imagen: "media/imgur/zZyvZaR.jpeg",
    sonido: "media/pasaje-39.mp3",
    texto: `Los chicos hablan entre sí.
-¿Conocés la historia de Orión?

Orión era un cazador que decía que podía matar cualquier bestia sobre la tierra.
Entonces Gea, la Madre Tierra, le mandó un escorpión chiquitito
que lo mató picándole el pie.
Entonces las diosas le pidieron a Zeus que lo pusiera en el cielo,
con las estrellas. Y Zeus lo puso a él, pero también al escorpión.
Así que ahora cuando sale Escorpio en el cielo,
Orión se esconde, como si escapara de él todo el tiempo.


[[Irse]]`
  },

  "Irse": {
    imagen: "media/imgur/qLadqcD.png",
    sonido: "media/pasaje-41-bici.mp3",
    texto: `Los chicos te acercaron a la estación, agarraste tu bici.
Mientras andás por la calle, la neblina del amanecer congela la punta de tu nariz.
Frenás en un mercado, está cerrado, en la puerta dice los horarios.

Falta media hora para abrir.
Ya se va a hacer de día.

[[Esperar]]`
  },

  "Esperar": {
    imagen: "media/imgur/8gvLjGl.png",
    sonido: "media/pasaje-42.mp3",
    texto: `Se prende una luz blanca y se acerca a la puerta una señora mayor con un delantal.

-“Metete, que hace frío”

El local es de paredes blancas con el piso gris,
en el mostrador hay una estantería con revistas y figuritas,
al lado, colgadas en la pared, hay velas.
Elegís una.
Al lado hay una vitrina para tortas y tartas pero en realidad solo queda una:

[[Tartita de frutilla]]`
  },

  "Tartita de frutilla": {
    imagen: "media/imgur/6sfP5gt.png",
    sonido: "media/pasaje-43.mp3",
    texto: `-“Una torta y una vela. ¿De quién es el cumpleaños?”

[[-“Mío, quería pedir un deseo antes de irme a dormir.”]]
[[-“No, de nadie, la vela es para otra cosa.”]]`
  },

  "-“Mío, quería pedir un deseo antes de irme a dormir.”": {
    imagen: "media/imgur/PayrqsQ.png",
    sonido: "media/madrugada.mp3",
    texto: `-“Eso está muy bien, los deseos hay que pedirlos.
Dejá, querido, no necesitás pagar nada”
[[Volver a casa]]`
  },

  "-“No, de nadie, la vela es para otra cosa.”": {
    imagen: "media/imgur/PayrqsQ.png",
    sonido: "media/madrugada.mp3",
    texto: `A la señora no le gustó tu respuesta.

- “Son $4000”

No te alcanza la plata.
Dejás la vela.

[[Volver a la casa]]`
  },

  "Volver a casa": {
    imagen: "media/vela.png",
    sonido: "media/pasaje-49.mp3",
    texto: `Estás frente a la vela prendida.

Deseás que:
{escribir: deseo}

Cerrás los ojos y
[[se termina el día]]`
  },

  "Volver a la casa": {
    imagen: "media/vela.png",
    sonido: "media/pasaje-49.mp3",
    texto: `En tu casa,
prendés un encendedor enfrente tuyo.
Soplás.
Deseás que:
{escribir: deseo}

Cerrás los ojos y
[[se termina el día]]`
  },

  "se termina el día": {
    fin: true,                  // termina el juego: aparece la opción de reiniciar
    texto: `"{emocion}
{cosas}
{deseo}"`
  }

};
