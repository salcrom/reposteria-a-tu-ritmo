const common = {
  category:"tartas", method:"horno", difficulty:"media", base:16, squareMoldCm:20,
  time:"40 min de horno + una noche de frío", priority:"new", migration:"complete",
  status:"pendiente de prueba", origin:"Instagram", emoji:"🍫",
  source:"https://www.instagram.com/p/Df-WJbjxUEU/",
  photo:{
    src:"bocados-cheesecake.jpg",
    alt:"Bocados cuadrados bañados en chocolate negro, con relleno de queso y base de galleta visibles en el corte.",
    caption:"Imagen ilustrativa generada a partir de la receta."
  },
  ingredientGroups:[
    {title:"Base de galleta",start:0},
    {title:"Relleno",start:2},
    {title:"Baño de chocolate",start:8}
  ]
};

function makeBites(withYogurt) {
  const filling = withYogurt
    ? [[375,"g","yogur griego ligero natural sin azúcar"],[2,"ud","huevos M"],[60,"g","azúcar"],[20,"g","maicena"],[0.5,"cdta","vainilla (opcional)"]]
    : [[600,"g","queso crema"],[200,"ml","nata para montar (35 % de materia grasa)"],[3,"ud","huevos M"],[150,"g","azúcar"],[20,"g","maicena"],[1,"cdta","vainilla"]];
  const chocolateIndex = 2 + filling.length;
  return {
    ...common,
    ...(withYogurt ? {base:10,squareMoldCm:16,time:"Comprobar desde 30 min + una noche de frío"} : {}),
    ingredientGroups:common.ingredientGroups.map(group=>group.start===8 ? {...group,start:chocolateIndex} : group),
    photo:withYogurt ? {...common.photo,alt:"Bocados bañados en chocolate negro con relleno claro y base de galleta."} : common.photo,
    id:withYogurt ? "bocados-cheesecake-yogur-chocolate" : "bocados-cheesecake-chocolate",
    title:withYogurt ? "Bocados de yogur griego al chocolate sin queso crema" : "Bocados de tarta de queso al chocolate",
    desc:withYogurt ? "Bocados de yogur griego con base de galleta y cobertura crujiente." : "Cuadraditos de cheesecake horneada con base de galleta y baño de chocolate negro.",
    ingredients:[
      [withYogurt?75:120,"g","galletas María o digestive"],[withYogurt?44:70,"g","mantequilla fundida"],
      ...filling,
      [withYogurt?250:400,"g","chocolate negro de repostería para bañar"]
    ],
    steps:[
      ["Preparar el molde y la base","Precalienta a 170 °C con calor arriba y abajo. Para {{servings}} bocados, forra un molde cuadrado de unos {{squareMoldCm}} cm de lado. "+(withYogurt?"Para la tanda de tres yogures también sirve un molde redondo de 18 cm. ":"")+"Mezcla {{ingredient:0}} de galletas trituradas con {{ingredient:1}} de mantequilla, compacta en el fondo y refrigera."],
      ["Preparar el relleno",withYogurt ? "Si ves suero separado al abrir los vasitos, retíralo antes de mezclar. Mezcla {{ingredient:2}} de yogur con {{ingredient:4}} de azúcar, {{ingredient:5}} de maicena y {{ingredient:6}} de vainilla. Incorpora los huevos ({{ingredient:3}}) sin batir de más. Si necesitas una fracción de huevo, bátelo aparte y mide la parte indicada." : `Mezcla {{ingredient:2}} de queso crema con {{ingredient:5}} de azúcar y {{ingredient:7}} de vainilla. Añade los huevos ({{ingredient:4}}), {{ingredient:6}} de maicena y {{ingredient:3}} de nata. Remueve solo hasta integrar. Si la cantidad de huevo es fraccionaria, bate un huevo aparte y mide la parte necesaria.`],
      ["Hornear","Vierte el relleno sobre la base y "+(withYogurt?"empieza a comprobar a los 30 minutos. ":"hornea unos 40 minutos con el grosor de referencia. ")+"Comprueba que los bordes estén firmes y el centro tiemble ligeramente, sin verse líquido. Apaga el horno y deja la puerta entreabierta 20 minutos."],
      ["Enfriar y cortar","Deja templar, refrigera toda la noche y corta en {{servings}} bocados de tamaño parecido. Mantenlos fríos hasta el baño."],
      ["Bañar en chocolate",`Funde {{ingredient:${chocolateIndex}}} de chocolate en tandas de 15 segundos en el microondas, removiendo entre cada tanda. Baña los bocados con un tenedor, escurre el exceso y déjalos sobre papel de horno en la nevera hasta que la cobertura endurezca.`]
    ],
    note:withYogurt
      ? "Ambas variantes se preparan sin queso crema. La maicena ayuda a que el relleno se pueda cortar en frío. Contiene leche, huevo y gluten con galletas convencionales. Pendiente de prueba en cocina."
      : "Cantidades y molde de referencia del reel. El chocolate es la cantidad para bañar, por lo que puede sobrar. Contiene leche, huevo y gluten con galletas convencionales. Pendiente de prueba en cocina."
  };
}

const yogurtBites = makeBites(true);
const yogurtCookingSteps = [
["Hornear y comprobar el cuajado","Vierte el relleno sobre la base y pon el molde en la rejilla central a 170 °C, con calor arriba y abajo. Para el grosor de referencia, empieza a comprobar a los 30 minutos. Mueve suavemente el molde: los bordes deben estar firmes y solo el centro debe temblar un poco, como un flan. Si ves ondas líquidas, hornea 3–5 minutos más y vuelve a comprobar. Apaga el horno cuando el centro aún tiemble ligeramente."],
["Enfriar y cortar","Deja el molde 20 minutos dentro del horno apagado con la puerta entreabierta. Sácalo, deja que pierda el calor y refrigéralo toda la noche. Desmolda en frío y corta en {{servings}} bocados. Limpia el cuchillo entre cortes y mantén los bocados fríos hasta bañarlos en chocolate."]
];
yogurtBites.steps.splice(2,2,...yogurtCookingSteps);
const coatingSteps = [
  ["Preparar los bocados","Corta la tarta tras una noche en la nevera. Si los bocados se deforman al levantarlos, ponlos separados en el congelador 20–30 minutos para que se afirmen. Si mantienen la forma, báñalos directamente fríos. Comprueba que estén secos por fuera."],
  ["Con termómetro: fundir el chocolate","Si vas a trabajar sin termómetro, salta los dos pasos con termómetro. Con un cuenco y utensilios secos, funde {{ingredient:7}} de chocolate negro en el microondas en tandas de 15 segundos, removiendo entre cada tanda. Calienta hasta 45–50 °C. Si el envase indica una curva propia, sigue esa."],
  ["Con termómetro: enfriar y volver a calentar","Remueve mientras baja a 27 °C. Puedes apoyar el cuenco en otro con agua fresca, evitando salpicaduras. Seca el exterior del cuenco y recalienta en pulsos de 3–5 segundos, removiendo y midiendo cada vez, hasta 31–32 °C. Pasa al paso de bañar."],
  ["Sin termómetro: fundir parcialmente y probar","Pica fino {{ingredient:7}} de chocolate negro de cobertura en buen estado. En un cuenco seco, calienta en pulsos de 10 segundos y remueve bien cada vez. Para cuando esté casi fundido y aún queden trocitos. Remueve fuera del microondas hasta que el calor residual los funda. Extiende una capa fina sobre papel de horno y espera unos minutos a temperatura ambiente. Si queda firme y se despega del papel, baña los bocados. Si sigue blanda, puedes bañarlos y refrigerarlos para que la capa fina se endurezca, aunque el chasquido será menos predecible."],
  ["Bañar y dejar endurecer","Apoya cada bocado en un tenedor con la base de galleta abajo. Si es delicado, cúbrelo con una cucharita. Escurre el exceso para dejar una capa fina y deslízalo sobre papel de horno con otro tenedor. Refrigera hasta que la cobertura esté firme."]
];
yogurtBites.steps.splice(4,1,...coatingSteps);
const creamIngredients = yogurtBites.ingredients.map((ingredient,index)=>
  index===2 ? [345,"g",ingredient[2]] : ingredient
);
creamIngredients.splice(7,0,[30,"g","nata líquida para montar, sin montar"]);

yogurtBites.variantLabel = "Relleno";
yogurtBites.variants = [
  {
    title:"Sin nata",
    desc:"Tres yogures de 125 g para la tanda de 10 bocados.",
    time:yogurtBites.time,
    ingredients:yogurtBites.ingredients,
    steps:yogurtBites.steps
  },
  {
    title:"Con nata",
    desc:"Para 10 bocados, sustituye 30 g de yogur por 30 g de nata. Mantén 2 huevos M y 20 g de maicena.",
    time:yogurtBites.time,
    ingredients:creamIngredients,
    ingredientGroups:yogurtBites.ingredientGroups.map(group=>group.start===7 ? {...group,start:8} : group),
    steps:[
      yogurtBites.steps[0],
      ["Preparar el relleno",yogurtBites.steps[1][1].replace("de yogur con","de yogur con {{ingredient:7}} de nata líquida,")],
      ...yogurtCookingSteps,
      ...coatingSteps.map(([title,body])=>[title,body.replace("{{ingredient:7}}","{{ingredient:8}}")])
    ]
  }
];

export default [makeBites(false),yogurtBites];
