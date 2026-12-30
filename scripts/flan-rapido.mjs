const flan = {
  id:"flan-rapido-en-taza",
  title:"Flan rápido en taza, sin horno",
  category:"flanes",method:"baño María",difficulty:"fácil",base:1,
  time:"Comprobar desde 20 min en vitrocerámica + enfriado",
  priority:"new",migration:"complete",status:"pendiente de prueba",
  origin:"Instagram",author:"@kai.cooks.well",emoji:"🍮",
  source:"https://www.instagram.com/kai.cooks.well/reel/DhfBqS9te0U/",
  desc:"Flan individual de huevo con leche o nata, endulzado con miel y cocido en un cazo.",
  ingredients:[
    [1,"ud","huevo"],[120,"ml","leche"],[1,"cda","miel"],[1,"pizca","canela molida"],
    ["al gusto","","sirope de arce para servir"]
  ],
  steps:[
    ["Mezclar","Bate el huevo ({{ingredient:0}}) con {{ingredient:2}} de miel, {{ingredient:1}} de leche y la canela, sin hacer mucha espuma."],
    ["Preparar el baño María","Reparte la mezcla en {{servings}} tazas o flaneras resistentes al calor de unos 200–250 ml cada una. Cubre cada recipiente con papel de aluminio y colócalo en un cazo con agua hasta media altura. Mantén un hervor suave y tapa el cazo."],
    ["Comprobar el cuajado","En vitrocerámica, empieza a comprobar tras 20 minutos de hervor suave. Si el centro sigue líquido, cocina 5 minutos más y vuelve a comprobar. Retira cuando esté cuajado, con un ligero temblor en el centro. Para varias raciones conserva el tamaño de las tazas y cocina por tandas si no caben juntas."],
    ["Enfriar y servir","Saca los recipientes con cuidado, deja templar y refrigera hasta que el flan esté frío y firme. Pasa un cuchillo fino por el borde, vuelca sobre un plato y añade sirope de arce al gusto."]
  ],
  note:"Adaptada del texto del reel. En la vitrocerámica del propietario necesitó al menos 20 minutos. El tiempo puede variar según la potencia y el recipiente. Los 120 ml equivalen aproximadamente a media taza. Instagram etiqueta el vídeo como contenido de IA. Contiene huevo y leche."
};

flan.variantLabel = "Lácteo";
flan.variants = [
  {title:"Con leche",desc:"Flan del reel, con leche.",time:flan.time,ingredients:flan.ingredients,steps:flan.steps},
  {
    title:"Con nata",
    desc:"Para un flan más untuoso, usa nata líquida sin montar. Variante pendiente de prueba.",
    time:flan.time,
    ingredients:flan.ingredients.map((item,index)=>index===1 ? [120,"ml","nata líquida sin montar"] : item),
    steps:flan.steps.map(([title,body],index)=>[
      title,index===0 ? body.replace("de leche","de nata líquida sin montar") : body
    ])
  }
];

export default flan;
