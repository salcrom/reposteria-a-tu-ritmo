const cheesecake = {
  id:"cheesecake-mascarpone",
  title:"Cheesecake cremosa de mascarpone",
  category:"tartas", method:"horno", difficulty:"fácil",
  base:8, roundMoldCm:18, time:"45–55 min de horno + 6 h de frío",
  priority:"new", migration:"complete", status:"pendiente de prueba",
  origin:"Receta propia", emoji:"🍰",
  desc:"Tarta horneada de mascarpone y vainilla sobre una base de galleta.",
  photo:{
    src:"cheesecake-mascarpone.jpg",
    alt:"Cheesecake de mascarpone con una porción cortada que muestra el relleno cremoso y la base de galleta.",
    caption:"Imagen ilustrativa generada a partir de la receta."
  },
  ingredientGroups:[{title:"Base de galleta",start:0},{title:"Relleno de mascarpone",start:2}],
  ingredients:[
    [150,"g","galletas María o digestive"],[60,"g","mantequilla fundida"],
    [500,"g","mascarpone"],[150,"ml","nata para montar, sin montar"],
    [3,"ud","huevos M"],[110,"g","azúcar"],[15,"g","maicena"],[1,"cdta","extracto de vainilla"]
  ],
  steps:[
    ["Preparar la base","Precalienta a 160 °C con calor arriba y abajo. Para {{servings}} raciones, forra un molde desmontable de unos {{roundMoldCm}} cm de diámetro. Tritura {{ingredient:0}} de galletas, mezcla con {{ingredient:1}} de mantequilla, compacta en el fondo y refrigera mientras haces el relleno."],
    ["Mezclar el relleno","Remueve {{ingredient:2}} de mascarpone con {{ingredient:5}} de azúcar y {{ingredient:7}} de vainilla. Disuelve {{ingredient:6}} de maicena en {{ingredient:3}} de nata fría y agrégala. Incorpora los huevos ({{ingredient:4}}) sin batir de más. Si necesitas una fracción de huevo, bátelo aparte y mide la parte indicada."],
    ["Hornear y comprobar","Vierte el relleno sobre la base y hornea en la rejilla central. Con el grosor de referencia, empieza a comprobar a los 45 minutos. Los bordes deben estar firmes y el centro debe temblar suavemente como un bloque. Si hace ondas líquidas, hornea 5 minutos más y vuelve a comprobar."],
    ["Enfriar y servir","Deja templar en el molde sobre una rejilla, refrigera al menos 6 horas y desmolda en frío. Si te apetece, sirve con frambuesas o compota de frutos rojos."]
  ],
  note:"Contiene leche, huevo y gluten con galletas convencionales. Mantén refrigerada. Pendiente de prueba en cocina."
};

cheesecake.variantLabel = "Relleno";
cheesecake.variants = [
  {
    title:"Con nata",
    desc:"Relleno de mascarpone y nata.",
    time:cheesecake.time,
    ingredients:cheesecake.ingredients,
    steps:cheesecake.steps
  },
  {
    title:"Con yogur griego ligero",
    desc:"Sustituye la nata por yogur natural sin azúcar. El relleno puede quedar algo más ácido y menos untuoso.",
    time:"Comprobar desde 45 min + 6 h de frío",
    ingredients:cheesecake.ingredients.map((ingredient,index)=>{
      if(index===3) return [150,"g","yogur griego ligero natural sin azúcar"];
      if(index===6) return [20,"g","maicena"];
      return ingredient;
    }),
    steps:[
      cheesecake.steps[0],
      ["Mezclar el relleno","Si el yogur tiene suero separado, retíralo antes de pesarlo. Remueve {{ingredient:2}} de mascarpone con {{ingredient:5}} de azúcar y {{ingredient:7}} de vainilla. Mezcla {{ingredient:6}} de maicena con {{ingredient:3}} de yogur e incorpora al mascarpone. Añade los huevos ({{ingredient:4}}) sin batir de más. Si necesitas una fracción de huevo, bátelo aparte y mide la parte indicada."],
      ["Hornear y comprobar","Hornea en la rejilla central a 160 °C con calor arriba y abajo. Para el grosor de referencia, comprueba desde los 45 minutos. Los bordes deben estar firmes y el centro debe temblar suavemente como un bloque. Si hace ondas líquidas, hornea 5 minutos más y vuelve a comprobar."],
      cheesecake.steps[3]
    ]
  }
];

export default cheesecake;
