import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {RECIPES} from "../dist/recipes.js";

test("el catálogo reúne las colecciones sin duplicados",()=>{assert.equal(RECIPES.length,55);assert.equal(new Set(RECIPES.map(r=>r.id)).size,55);assert.equal(RECIPES.some(r=>r.id==="bunuelos-nata"),false)});
test("incluye las diez publicaciones pendientes",()=>{const ids=["yule-kinder","postre-recetasconsabor","coleccion-cinco-masas","coleccion-ocho-pasteles","postre-frio-chocolate","abuela-enrollada","kanelbullar","pancakes-chocolate","crepes-tiramisu","crema-pastelera"];for(const id of ids)assert.ok(RECIPES.find(r=>r.id===id),`falta ${id}`)});
test("la tarta fría de ColaCao conserva cantidades, proceso y procedencia",()=>{const r=RECIPES.find(x=>x.id==="postre-recetasconsabor");assert.equal(r.title,"Tarta fría de galletas María y ColaCao");assert.equal(r.base,6);assert.equal(r.ingredients.length,7);assert.match(r.steps.flat().join(" "),/No dejes que hierva/);assert.match(r.source,/DfdXZDjqG9L/);assert.equal(r.migration,"complete")});
test("las fichas completas tienen recorrido y procedencia",()=>{for(const r of RECIPES.filter(x=>x.migration==="complete")){assert.ok(r.ingredients.length>=5,`${r.id} sin ingredientes`);assert.ok(r.steps.length>=4,`${r.id} sin pasos`);assert.ok(r.source || r.origin==="Receta propia",`${r.id} sin fuente`);assert.ok(r.note,`${r.id} sin nota`)}});
test("las fichas incompletas no aparentan estar terminadas",()=>{for(const r of RECIPES.filter(x=>x.migration!=="complete")){assert.equal(r.ingredients.length,0);assert.match(r.status,/pendiente|faltan/)}});
test("la PWA declara instalación y actualización",async()=>{const [html,manifest,sw]=await Promise.all([readFile(new URL("../dist/index.html",import.meta.url),"utf8"),readFile(new URL("../dist/manifest.webmanifest",import.meta.url),"utf8"),readFile(new URL("../dist/service-worker.js",import.meta.url),"utf8")]);assert.match(html,/apple-mobile-web-app-capable/);assert.match(html,/Actualizar PWA/);assert.equal(JSON.parse(manifest).display,"standalone");assert.match(sw,/SKIP_WAITING/)});
test("los pasos variables de Kanelbullar escalan cantidades y unidades",()=>{const r=RECIPES.find(x=>x.id==="kanelbullar");assert.match(r.steps.flat().join(" "),/\{\{ingredient:6\}\}/);assert.match(r.steps.flat().join(" "),/\{\{ingredient:7\}\}/);assert.match(r.steps.flat().join(" "),/\{\{servings\}\}/)});
test("el detalle se abre como modal accesible sin desplazar la página",async()=>{const [app,css]=await Promise.all([readFile(new URL("../dist/app.js",import.meta.url),"utf8"),readFile(new URL("../dist/modal.css",import.meta.url),"utf8")]);assert.match(app,/role="dialog"/);assert.match(app,/aria-modal="true"/);assert.match(app,/e\.key==="Escape"/);assert.doesNotMatch(app,/scrollIntoView/);assert.match(css,/position:fixed/);assert.match(css,/body\.modal-open\{overflow:hidden\}/)});
test("los pancakes ofrecen tres grosores sin sustituir los rellenos de chocolate",async()=>{
  const r=RECIPES.find(x=>x.id==="pancakes-tres-grosores");
  assert.ok(RECIPES.find(x=>x.id==="pancakes-chocolate"));
  assert.equal(r.category,"sarten");
  assert.deepEqual(r.variants.map(x=>x.title),["Finos","Medios","Esponjosos (fluffy)"]);
  assert.deepEqual(r.variants.map(x=>x.ingredients.find(i=>i[2]==="leche")[0]),[220,150,120]);
  assert.ok(r.variants.every(x=>x.steps.length>=4));
  const app=await readFile(new URL("../dist/app.js",import.meta.url),"utf8");
  assert.match(app,/pancake-variant/);
  assert.match(app,/r\.variants\?\.\[state\.variant\]/);
});
