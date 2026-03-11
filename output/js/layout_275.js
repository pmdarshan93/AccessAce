
class Layout275 { // Line_Number: 2260






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Layout275) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_226222614_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_226422637_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_226922694_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_226222614_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_226222609?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_226422637_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_226422632?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_226922694_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_226922689?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();

this.showHTMLContent();


}

loadUI() {



this.v_226222609?.();
this.v_226422632?.();
this.v_226922689?.();

}



 v_226222609(){



let ui_authify1_uniq_id_v_226222614_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_226222614_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_226222614_1 + ".theme");
this._el.style.setProperty("--layout_0_v_226222609_background-color", "var(--" + "sidebar" + "-" +v_226222614_1 + ")");



}
 v_226422632(){



let ui_authify1_uniq_id_v_226422637_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_226422637_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_226422637_1 + ".theme");
this._el.style.setProperty("--layout_0_v_226422632_color", "var(--" + "font_color" + "-" +v_226422637_1 + ")");



}
 v_226922689(){



let ui_authify1_uniq_id_v_226922694_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_226922694_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_226922694_1 + ".theme");
this._el.style.setProperty("--layout_0_v_226922689_background-color", "var(--" + "sidebar" + "-" +v_226922694_1 + ")");



}

















showHTMLContent(){

if(false){
_getFileContentAsNode("/src/auth_page_creation_page273.html", (node) => {
let layout = this._el.querySelector("#ui_authify1");
if (layout != null) {
removeColectionLayouts(layout)
layout.appendChild(node);
}});}

if(false){
_getFileContentAsNode("/src/auth_page_refresh_page274.html", (node) => {
let layout = this._el.querySelector("#ui_authify1");
if (layout != null) {
removeColectionLayouts(layout)
layout.appendChild(node);
}});}
}
destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Layout275(layout_275){
layout_275.obj = new Layout275(layout_275);


}








class Row279 { // Line_Number: 2480




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row279) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 2;





this._unsubscribeFns = [];

appContext.register(this._el, this);


this._onClick = this._onClick.bind(this);
this._el.addEventListener('click', this._onClick);

















}










_subscribe() {


let ui_authify1_uniq_id_v_250025529_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250325591_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250825697_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250825713_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250825729_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250225564_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250425617_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250525634_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_251025765_1 = document.getElementById("ui_authify1").obj.__uniq_id;



this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250025529_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this), this.v_250425610.bind(this), this.v_250925747.bind(this), this.v_251425851.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250325591_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this), this.v_250425610.bind(this), this.v_250925747.bind(this), this.v_251425851.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250825697_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this), this.v_250425610.bind(this), this.v_250925747.bind(this), this.v_251425851.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250825713_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this), this.v_250425610.bind(this), this.v_250925747.bind(this), this.v_251425851.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250825729_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this), this.v_250425610.bind(this), this.v_250925747.bind(this), this.v_251425851.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250225564_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250425617_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_250425610.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250525634_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_250425610.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_251025765_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_250925747.bind(this)]);

}));

this._unsubscribeFns.push(
this._store.subscribe("row_279." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([this.v_251425851.bind(this)]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("row_279." + this.__uniq_id + ".pressed", this.#pressed);
const row_279_pressed_url_value = getValueFromUrl("row_279." + this.__uniq_id + ".pressed");
if(this._store.getState("row_279." + this.__uniq_id + ".pressed") === undefined){
const effective_value = row_279_pressed_url_value !== undefined ? row_279_pressed_url_value : this.#pressed;
this._store.setState("row_279." + this.__uniq_id + ".pressed", effective_value);
}








this._subscribe();
this.loadUI();




}

loadUI() {


this.v_250125546?.();
this.v_250425610?.();
this.v_250925747?.();
this.v_251425851?.();


}


v_250125546() {
const _call_back = null;

let ui_authify1_uniq_id_v_250025529_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250025529_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250025529_1 + ".selected_category");

let v_250025537_1 = this._el.querySelector("#main_clients5").obj?.key;
let v_250025535_1 = v_250025529_1==v_250025537_1;

if(v_250025535_1){






let ui_authify1_uniq_id_v_250225564_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250225564_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250225564_1 + ".theme");
this._el.style.setProperty("--row_2_v_250225559_color", "var(--" + "sidebar" + "-" +v_250225564_1 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_row_2_v_250125546");

}
else{

this._el.classList.contains("condition_row_2_v_250125546") ? this._el.classList.remove("condition_row_2_v_250125546") : null;

}
}
v_250425610() {
const _call_back = null;

let ui_authify1_uniq_id_v_250325591_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250325591_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250325591_1 + ".selected_category");

let v_250325599_1 = this._el.querySelector("#main_clients5").obj?.key;
let v_250325597_1 = v_250325591_1==v_250325599_1;
let v_250325588_1 = !(v_250325597_1);

if(v_250325588_1){






let ui_authify1_uniq_id_v_250425617_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250425617_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250425617_1 + ".theme");
this._el.style.setProperty("--row_2_v_250425612_background-color", "var(--" + "sidebar" + "-" +v_250425617_1 + ")");

// om_conditional_expansion Yet To Handled






let ui_authify1_uniq_id_v_250525634_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250525634_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250525634_1 + ".theme");
this._el.style.setProperty("--row_2_v_250525629_color", "var(--" + "font_color" + "-" +v_250525634_1 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_row_2_v_250425610");

}
else{

this._el.classList.contains("condition_row_2_v_250425610") ? this._el.classList.remove("condition_row_2_v_250425610") : null;

}
}
v_250925747() {
const _call_back = null;

let ui_authify1_uniq_id_v_250825697_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250825697_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250825697_1 + ".selected_category");

let v_250825703_1 = v_250825697_1=="client_overview";
let v_250825695_1 = v_250825703_1;

let ui_authify1_uniq_id_v_250825713_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250825713_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250825713_1 + ".selected_category");

let v_250825719_1 = v_250825713_1=="client_info";
let v_250825711_1 = v_250825719_1;

let ui_authify1_uniq_id_v_250825729_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250825729_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250825729_1 + ".selected_category");

let v_250825735_1 = v_250825729_1=="project_info";
let v_250825727_1 = v_250825735_1;
let v_250825726_1 = v_250825711_1||v_250825727_1;
let v_250825710_1 = v_250825695_1||v_250825726_1;

if(v_250825710_1){






let ui_authify1_uniq_id_v_251025765_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_251025765_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_251025765_1 + ".theme");
this._el.style.setProperty("--row_2_v_251025760_color", "var(--" + "sidebar" + "-" +v_251025765_1 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_row_2_v_250925747");

}
else{

this._el.classList.contains("condition_row_2_v_250925747") ? this._el.classList.remove("condition_row_2_v_250925747") : null;

}
}
v_251425851() {
const _call_back = null;


if(this.#pressed){





}
else{



}
}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("row_279." + this.__uniq_id + ".pressed", true);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("row_279." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("row_279." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("row_279." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row279(row_279){
row_279.obj = new Row279(row_279);


}






class Row281 { // Line_Number: 2480






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row281) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 3;





this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {


let ui_authify1_uniq_id_v_250025529_2 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250325591_2 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250225564_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250425617_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250525634_1 = document.getElementById("ui_authify1").obj.__uniq_id;



this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250025529_2 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this), this.v_250425610.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250325591_2 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this), this.v_250425610.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250225564_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250425617_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_250425610.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250525634_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_250425610.bind(this)]);

}));






}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {


this.v_250125546?.();
this.v_250425610?.();


}


v_250125546() {
const _call_back = null;

let ui_authify1_uniq_id_v_250025529_2 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250025529_2 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250025529_2 + ".selected_category");

let v_250025537_2 = this._el.querySelector("#main_dashboard7").obj?.key;
let v_250025535_2 = v_250025529_2==v_250025537_2;

if(v_250025535_2){






let ui_authify1_uniq_id_v_250225564_2 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250225564_2 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250225564_2 + ".theme");
this._el.style.setProperty("--row_3_v_250225559_color", "var(--" + "sidebar" + "-" +v_250225564_2 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_row_3_v_250125546");

}
else{

this._el.classList.contains("condition_row_3_v_250125546") ? this._el.classList.remove("condition_row_3_v_250125546") : null;

}
}
v_250425610() {
const _call_back = null;

let ui_authify1_uniq_id_v_250325591_2 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250325591_2 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250325591_2 + ".selected_category");

let v_250325599_2 = this._el.querySelector("#main_dashboard7").obj?.key;
let v_250325597_2 = v_250325591_2==v_250325599_2;
let v_250325588_2 = !(v_250325597_2);

if(v_250325588_2){






let ui_authify1_uniq_id_v_250425617_2 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250425617_2 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250425617_2 + ".theme");
this._el.style.setProperty("--row_3_v_250425612_background-color", "var(--" + "sidebar" + "-" +v_250425617_2 + ")");

// om_conditional_expansion Yet To Handled






let ui_authify1_uniq_id_v_250525634_2 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250525634_2 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250525634_2 + ".theme");
this._el.style.setProperty("--row_3_v_250525629_color", "var(--" + "font_color" + "-" +v_250525634_2 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_row_3_v_250425610");

}
else{

this._el.classList.contains("condition_row_3_v_250425610") ? this._el.classList.remove("condition_row_3_v_250425610") : null;

}
}



















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row281(row_281){
row_281.obj = new Row281(row_281);


}






class Row283 { // Line_Number: 2480






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row283) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 4;





this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {


let ui_authify1_uniq_id_v_250025529_3 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250325591_3 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250225564_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250425617_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250525634_1 = document.getElementById("ui_authify1").obj.__uniq_id;



this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250025529_3 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this), this.v_250425610.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250325591_3 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this), this.v_250425610.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250225564_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250425617_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_250425610.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250525634_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_250425610.bind(this)]);

}));






}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {


this.v_250125546?.();
this.v_250425610?.();


}


v_250125546() {
const _call_back = null;

let ui_authify1_uniq_id_v_250025529_3 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250025529_3 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250025529_3 + ".selected_category");

let v_250025537_3 = this._el.querySelector("#main_trash9").obj?.key;
let v_250025535_3 = v_250025529_3==v_250025537_3;

if(v_250025535_3){






let ui_authify1_uniq_id_v_250225564_3 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250225564_3 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250225564_3 + ".theme");
this._el.style.setProperty("--row_4_v_250225559_color", "var(--" + "sidebar" + "-" +v_250225564_3 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_row_4_v_250125546");

}
else{

this._el.classList.contains("condition_row_4_v_250125546") ? this._el.classList.remove("condition_row_4_v_250125546") : null;

}
}
v_250425610() {
const _call_back = null;

let ui_authify1_uniq_id_v_250325591_3 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250325591_3 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250325591_3 + ".selected_category");

let v_250325599_3 = this._el.querySelector("#main_trash9").obj?.key;
let v_250325597_3 = v_250325591_3==v_250325599_3;
let v_250325588_3 = !(v_250325597_3);

if(v_250325588_3){






let ui_authify1_uniq_id_v_250425617_3 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250425617_3 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250425617_3 + ".theme");
this._el.style.setProperty("--row_4_v_250425612_background-color", "var(--" + "sidebar" + "-" +v_250425617_3 + ")");

// om_conditional_expansion Yet To Handled






let ui_authify1_uniq_id_v_250525634_3 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250525634_3 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250525634_3 + ".theme");
this._el.style.setProperty("--row_4_v_250525629_color", "var(--" + "font_color" + "-" +v_250525634_3 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_row_4_v_250425610");

}
else{

this._el.classList.contains("condition_row_4_v_250425610") ? this._el.classList.remove("condition_row_4_v_250425610") : null;

}
}



















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row283(row_283){
row_283.obj = new Row283(row_283);


}






class Row285 { // Line_Number: 2480






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row285) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 5;





this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {


let ui_authify1_uniq_id_v_250025529_4 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250325591_4 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250225564_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250425617_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_250525634_1 = document.getElementById("ui_authify1").obj.__uniq_id;



this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250025529_4 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this), this.v_250425610.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250325591_4 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this), this.v_250425610.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250225564_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_250125546.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250425617_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_250425610.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_250525634_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_250425610.bind(this)]);

}));






}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {


this.v_250125546?.();
this.v_250425610?.();


}


v_250125546() {
const _call_back = null;

let ui_authify1_uniq_id_v_250025529_4 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250025529_4 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250025529_4 + ".selected_category");

let v_250025537_4 = this._el.querySelector("#main_log11").obj?.key;
let v_250025535_4 = v_250025529_4==v_250025537_4;

if(v_250025535_4){






let ui_authify1_uniq_id_v_250225564_4 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250225564_4 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250225564_4 + ".theme");
this._el.style.setProperty("--row_5_v_250225559_color", "var(--" + "sidebar" + "-" +v_250225564_4 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_row_5_v_250125546");

}
else{

this._el.classList.contains("condition_row_5_v_250125546") ? this._el.classList.remove("condition_row_5_v_250125546") : null;

}
}
v_250425610() {
const _call_back = null;

let ui_authify1_uniq_id_v_250325591_4 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250325591_4 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250325591_4 + ".selected_category");

let v_250325599_4 = this._el.querySelector("#main_log11").obj?.key;
let v_250325597_4 = v_250325591_4==v_250325599_4;
let v_250325588_4 = !(v_250325597_4);

if(v_250325588_4){






let ui_authify1_uniq_id_v_250425617_4 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250425617_4 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250425617_4 + ".theme");
this._el.style.setProperty("--row_5_v_250425612_background-color", "var(--" + "sidebar" + "-" +v_250425617_4 + ")");

// om_conditional_expansion Yet To Handled






let ui_authify1_uniq_id_v_250525634_4 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_250525634_4 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_250525634_4 + ".theme");
this._el.style.setProperty("--row_5_v_250525629_color", "var(--" + "font_color" + "-" +v_250525634_4 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_row_5_v_250425610");

}
else{

this._el.classList.contains("condition_row_5_v_250425610") ? this._el.classList.remove("condition_row_5_v_250425610") : null;

}
}



















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row285(row_285){
row_285.obj = new Row285(row_285);


}




















class Column292 { // Line_Number: 2271






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column292) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 2;





this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_227322730_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_161515530_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_161715571_1 = document.getElementById("ui_authify1").obj.__uniq_id;



this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_227322730_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_227322725?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_161515530_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_161615547.bind(this), this.v_161815590.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_161715571_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_161615547.bind(this), this.v_161815590.bind(this)]);

}));







}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {


this.v_161615547?.();
this.v_161815590?.();
this.v_227322725?.();

}


v_161615547() {
const _call_back = null;

let ui_authify1_uniq_id_v_161515530_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_161515530_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_161515530_1 + ".selected_category");

let v_161515538_1 = this._el.querySelector("#page_clients15").obj?.key;
let v_161515536_1 = v_161515530_1==v_161515538_1;

if(v_161515536_1){



this._el.classList.add("condition_column_2_v_161615547");

}
else{

this._el.classList.contains("condition_column_2_v_161615547") ? this._el.classList.remove("condition_column_2_v_161615547") : null;

}
}
v_161815590() {
const _call_back = null;

let ui_authify1_uniq_id_v_161715571_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_161715571_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_161715571_1 + ".selected_category");

let v_161715579_1 = this._el.querySelector("#page_clients15").obj?.key;
let v_161715577_1 = v_161715571_1==v_161715579_1;
let v_161715568_1 = !(v_161715577_1);

if(v_161715568_1){



this._el.classList.add("condition_column_2_v_161815590");

}
else{

this._el.classList.contains("condition_column_2_v_161815590") ? this._el.classList.remove("condition_column_2_v_161815590") : null;

}
}
 v_227322725(){



let ui_authify1_uniq_id_v_227322730_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_227322730_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_227322730_1 + ".theme");
this._el.style.setProperty("--column_2_v_227322725_background-color", "var(--" + "page" + "-" +v_227322730_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column292(column_292){
column_292.obj = new Column292(column_292);


}





class Row296 { // Line_Number: 1630






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row296) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_163015717_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_163015717_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_163015709?.bind(this)]);

}));








}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {



this.v_163015709?.();

}



 v_163015709(){



this._el.style.setProperty("--row_1_v_163015709_font-weight", 600)

let v_163015731_1 = 35 + "px";
this._el.style.setProperty("--row_1_v_163015709_font-size", v_163015731_1)



let ui_authify1_uniq_id_v_163015717_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_163015717_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_163015717_1 + ".theme");
this._el.style.setProperty("--row_1_v_163015709_color", "var(--" + "font_color" + "-" +v_163015717_1 + ")")




}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row296(row_296){
row_296.obj = new Row296(row_296);


}








class Column298 { // Line_Number: 1635






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column298) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_163815838_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_163815838_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_163815833?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_163815833?.();

}



 v_163815833(){



let ui_authify1_uniq_id_v_163815838_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_163815838_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_163815838_1 + ".theme");
this._el.style.setProperty("--column_2_v_163815833_background-color", "var(--" + "button" + "-" +v_163815838_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column298(column_298){
column_298.obj = new Column298(column_298);


}


class Row299 { // Line_Number: 1640






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row299) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_164015867_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_164015867_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_164015862?.bind(this)]);

}));








}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {



this.v_164015862?.();

}



 v_164015862(){



let ui_authify1_uniq_id_v_164015867_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_164015867_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_164015867_1 + ".theme");
this._el.style.setProperty("--row_1_v_164015862_color", "var(--" + "font_color" + "-" +v_164015867_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row299(row_299){
row_299.obj = new Row299(row_299);


}






class Row300 { // Line_Number: 1642






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row300) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;






this._el.addEventListener('scroll', e => _updateLayerInfo_?.(e));



appContext.register(this._el, this);




















}































destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row300(row_300){
row_300.obj = new Row300(row_300);


}


class Column301 { // Line_Number: 1651






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column301) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;





this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_165816065_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_165816065_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_165816060?.bind(this)]);

}));








}
initUI() {
const _call_back = null;















this._subscribe();
this.loadUI();




}

loadUI() {



this.v_165816060?.();

}



 v_165816060(){



let ui_authify1_uniq_id_v_165816065_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_165816065_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_165816065_1 + ".theme");
this._el.style.setProperty("--column_1_v_165816060_background-color", "var(--" + "container" + "-" +v_165816065_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column301(column_301){
column_301.obj = new Column301(column_301);


}

class dynamic_Column301{ // Line_Number: 1651
constructor(el){
if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
this.is_infinite_scroll = false;
this.createDynamicLayout();
}
createDynamicLayout(){
if (this.is_infinite_scroll === true) {
return;
}
const tempParent = this._el.parentElement;
const layoutTemp = tempParent.querySelector(".f_Column301");
const oldLayouts = Array.from(this._el.querySelectorAll(":scope > .column.vertical_container"));
for (const el of oldLayouts) {
traverseAndDestroy(el);
}
oldLayouts.forEach(el => el.remove());
let dynamicWid = tempParent.querySelectorAll(":scope > .container.widget_container");

for (const [i, card] of dynamicWid.entries()) {
const layout = layoutTemp.content.firstElementChild.cloneNode(false);
layout.appendChild(card);
this._el.insertBefore(layout, layoutTemp);
card.style.display = "flex";

}

}

}
async function dynamic_f_Column301(column_301){
column_301.obj = new dynamic_Column301(column_301);
}




class Row303 { // Line_Number: 1664






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row303) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_166516144_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_166516144_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_166516139?.bind(this)]);

}));








}
initUI() {
const _call_back = null;










this._subscribe();
this.loadUI();




}

loadUI() {



this.v_166516139?.();

}



 v_166516139(){



let ui_authify1_uniq_id_v_166516144_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_166516144_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_166516144_1 + ".theme");
this._el.style.setProperty("--row_2_v_166516139_color", "var(--" + "font_color" + "-" +v_166516144_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row303(row_303){
row_303.obj = new Row303(row_303);


}








class Column306 { // Line_Number: 1675






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column306) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_167516226_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_167516226_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_167516221?.bind(this)]);

}));








}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {



this.v_167516221?.();

}



 v_167516221(){



let ui_authify1_uniq_id_v_167516226_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_167516226_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_167516226_1 + ".theme");
this._el.style.setProperty("--column_1_v_167516221_color", "var(--" + "button" + "-" +v_167516226_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column306(column_306){
column_306.obj = new Column306(column_306);


}










class Layout308 { // Line_Number: 1677






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Layout308) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);














appContext._layered_elements_.push(this);





}










_subscribe() {


let ui_authify1_uniq_id_v_168316311_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_168516329_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_168316311_1 + ".open_add_client_form", (data) => {
this._renderQueue.enqueue([this.v_168416315.bind(this), this.v_168616335.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_168516329_1 + ".open_add_client_form", (data) => {
this._renderQueue.enqueue([this.v_168416315.bind(this), this.v_168616335.bind(this)]);

}));







}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}
layeredElementUpdateUI(initial = false) {
let v_168716351_1 = appContext.rootElement.querySelector(".layout.authify.horizontal_container");
let layout_reference_rect_ = v_168716351_1.getBoundingClientRect();
const unscaledLeft = layout_reference_rect_.left / appContext._zoom_factor_;this._el.style.left = `${unscaledLeft}px`;
const unscaledTop  = layout_reference_rect_.top / appContext._zoom_factor_;this._el.style.top = `${unscaledTop}px`;

this._el.style.position = 'fixed';
if(initial){
this._el.style.zIndex = (isNaN(+getComputedStyle(v_168716351_1).zIndex) ? 0 : +getComputedStyle(v_168716351_1).zIndex) + 1;
}
updateZIndex();
}
loadUI() {


this.v_168416315?.();
this.v_168616335?.();


}


v_168416315() {
const _call_back = null;

let ui_authify1_uniq_id_v_168316311_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_168316311_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_168316311_1 + ".open_add_client_form");

if(v_168316311_1){



this._el.classList.add("condition_layout_2_v_168416315");

}
else{

this._el.classList.contains("condition_layout_2_v_168416315") ? this._el.classList.remove("condition_layout_2_v_168416315") : null;

}
}
v_168616335() {
const _call_back = null;

let ui_authify1_uniq_id_v_168516329_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_168516329_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_168516329_1 + ".open_add_client_form");
let v_168516326_1 = !(v_168516329_1);

if(v_168516326_1){



this._el.classList.add("condition_layout_2_v_168616335");

}
else{

this._el.classList.contains("condition_layout_2_v_168616335") ? this._el.classList.remove("condition_layout_2_v_168616335") : null;

}
}



















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Layout308(layout_308){
layout_308.obj = new Layout308(layout_308);


}


class Column309 { // Line_Number: 1691






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column309) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_169416433_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_169416433_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_169416428?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_169416428?.();

}



 v_169416428(){



let ui_authify1_uniq_id_v_169416433_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_169416433_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_169416433_1 + ".theme");
this._el.style.setProperty("--column_1_v_169416428_background-color", "var(--" + "page" + "-" +v_169416433_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column309(column_309){
column_309.obj = new Column309(column_309);


}





class Row311 { // Line_Number: 1696






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row311) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_174317037_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_174417069_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_174317037_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_174317032?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_174417069_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_174417045?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_174317032?.();
this.v_174417045?.();

}



 v_174317032(){



let ui_authify1_uniq_id_v_174317037_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_174317037_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_174317037_1 + ".theme");
this._el.style.setProperty("--row_2_v_174317032_background-color", "var(--" + "container" + "-" +v_174317037_1 + ")");



}
 v_174417045(){


let v_174417054_1 = 1 + "px";
this._el.style.setProperty("--row_2_v_174417045_border-width", v_174417054_1)

this._el.style.setProperty("--row_2_v_174417045_border-style", "solid")


let ui_authify1_uniq_id_v_174417069_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_174417069_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_174417069_1 + ".theme");
this._el.style.setProperty("--row_2_v_174417045_border-color", "var(--" + "border" + "-" +v_174417069_1 + ")")

let v_174417060_1 = 10 + "px";
this._el.style.setProperty("--row_2_v_174417045_border-radius", v_174417060_1)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row311(row_311){
row_311.obj = new Row311(row_311);


}







class Row313 { // Line_Number: 1699






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row313) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_170016499_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_170116531_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_170016499_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_170016494?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_170116531_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_170116507?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_170016494?.();
this.v_170116507?.();

}



 v_170016494(){



let ui_authify1_uniq_id_v_170016499_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_170016499_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_170016499_1 + ".theme");
this._el.style.setProperty("--row_4_v_170016494_background-color", "var(--" + "container" + "-" +v_170016499_1 + ")");



}
 v_170116507(){


let v_170116516_1 = 1 + "px";
this._el.style.setProperty("--row_4_v_170116507_border-width", v_170116516_1)

this._el.style.setProperty("--row_4_v_170116507_border-style", "solid")


let ui_authify1_uniq_id_v_170116531_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_170116531_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_170116531_1 + ".theme");
this._el.style.setProperty("--row_4_v_170116507_border-color", "var(--" + "border" + "-" +v_170116531_1 + ")")

let v_170116522_1 = 10 + "px";
this._el.style.setProperty("--row_4_v_170116507_border-radius", v_170116522_1)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row313(row_313){
row_313.obj = new Row313(row_313);


}







class Row315 { // Line_Number: 1706






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row315) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_174317037_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_174417069_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_174317037_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_174317032?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_174417069_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_174417045?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_174317032?.();
this.v_174417045?.();

}



 v_174317032(){



let ui_authify1_uniq_id_v_174317037_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_174317037_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_174317037_1 + ".theme");
this._el.style.setProperty("--row_6_v_174317032_background-color", "var(--" + "container" + "-" +v_174317037_1 + ")");



}
 v_174417045(){


let v_174417054_2 = 1 + "px";
this._el.style.setProperty("--row_6_v_174417045_border-width", v_174417054_2)

this._el.style.setProperty("--row_6_v_174417045_border-style", "solid")


let ui_authify1_uniq_id_v_174417069_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_174417069_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_174417069_1 + ".theme");
this._el.style.setProperty("--row_6_v_174417045_border-color", "var(--" + "border" + "-" +v_174417069_1 + ")")

let v_174417060_2 = 10 + "px";
this._el.style.setProperty("--row_6_v_174417045_border-radius", v_174417060_2)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row315(row_315){
row_315.obj = new Row315(row_315);


}







class Row317 { // Line_Number: 1708






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row317) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_174317037_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_174417069_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_174317037_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_174317032?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_174417069_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_174417045?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_174317032?.();
this.v_174417045?.();

}



 v_174317032(){



let ui_authify1_uniq_id_v_174317037_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_174317037_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_174317037_1 + ".theme");
this._el.style.setProperty("--row_8_v_174317032_background-color", "var(--" + "container" + "-" +v_174317037_1 + ")");



}
 v_174417045(){


let v_174417054_3 = 1 + "px";
this._el.style.setProperty("--row_8_v_174417045_border-width", v_174417054_3)

this._el.style.setProperty("--row_8_v_174417045_border-style", "solid")


let ui_authify1_uniq_id_v_174417069_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_174417069_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_174417069_1 + ".theme");
this._el.style.setProperty("--row_8_v_174417045_border-color", "var(--" + "border" + "-" +v_174417069_1 + ")")

let v_174417060_3 = 10 + "px";
this._el.style.setProperty("--row_8_v_174417045_border-radius", v_174417060_3)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row317(row_317){
row_317.obj = new Row317(row_317);


}




class Row318 { // Line_Number: 1710






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row318) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_171216647_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_171316679_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_171216647_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_171216642?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_171316679_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_171316655?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_171216642?.();
this.v_171316655?.();

}



 v_171216642(){



let ui_authify1_uniq_id_v_171216647_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_171216647_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_171216647_1 + ".theme");
this._el.style.setProperty("--row_9_v_171216642_background-color", "var(--" + "container" + "-" +v_171216647_1 + ")");



}
 v_171316655(){


let v_171316664_1 = 1 + "px";
this._el.style.setProperty("--row_9_v_171316655_border-width", v_171316664_1)

this._el.style.setProperty("--row_9_v_171316655_border-style", "solid")


let ui_authify1_uniq_id_v_171316679_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_171316679_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_171316679_1 + ".theme");
this._el.style.setProperty("--row_9_v_171316655_border-color", "var(--" + "border" + "-" +v_171316679_1 + ")")

let v_171316670_1 = 10 + "px";
this._el.style.setProperty("--row_9_v_171316655_border-radius", v_171316670_1)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row318(row_318){
row_318.obj = new Row318(row_318);


}














class Row323 { // Line_Number: 1727






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row323) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_175617268_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_175917307_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_176017339_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_175617268_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_175617263?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_175917307_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_175917302?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_176017339_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_176017315?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_175617263?.();
this.v_175917302?.();
this.v_176017315?.();

}



 v_175617263(){



let ui_authify1_uniq_id_v_175617268_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_175617268_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_175617268_1 + ".theme");
this._el.style.setProperty("--row_10_v_175617263_color", "var(--" + "font_color" + "-" +v_175617268_1 + ")");



}
 v_175917302(){



let ui_authify1_uniq_id_v_175917307_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_175917307_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_175917307_1 + ".theme");
this._el.style.setProperty("--row_10_v_175917302_background-color", "var(--" + "page" + "-" +v_175917307_1 + ")");



}
 v_176017315(){


let v_176017324_1 = 0 + "px";
this._el.style.setProperty("--row_10_v_176017315_border-width", v_176017324_1)

this._el.style.setProperty("--row_10_v_176017315_border-style", "solid")


let ui_authify1_uniq_id_v_176017339_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_176017339_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_176017339_1 + ".theme");
this._el.style.setProperty("--row_10_v_176017315_border-color", "var(--" + "border" + "-" +v_176017339_1 + ")")

let v_176017330_1 = 10 + "px";
this._el.style.setProperty("--row_10_v_176017315_border-radius", v_176017330_1)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row323(row_323){
row_323.obj = new Row323(row_323);


}


class Column324 { // Line_Number: 1765






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column324) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_174917163_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_174917163_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_174917158?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_174917158?.();

}



 v_174917158(){



let ui_authify1_uniq_id_v_174917163_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_174917163_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_174917163_1 + ".theme");
this._el.style.setProperty("--column_1_v_174917158_background-color", "var(--" + "button" + "-" +v_174917163_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column324(column_324){
column_324.obj = new Column324(column_324);


}






class Column326 { // Line_Number: 1767






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column326) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_174917163_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_174917163_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_174917158?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_174917158?.();

}



 v_174917158(){



let ui_authify1_uniq_id_v_174917163_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_174917163_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_174917163_1 + ".theme");
this._el.style.setProperty("--column_2_v_174917158_background-color", "var(--" + "button" + "-" +v_174917163_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column326(column_326){
column_326.obj = new Column326(column_326);


}










class Column328 { // Line_Number: 2271






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column328) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 3;



this._el.addEventListener('scroll', e => _updateLayerInfo_?.(e));

this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_227322730_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_10959450_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_10979491_1 = document.getElementById("ui_authify1").obj.__uniq_id;



this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_227322730_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_227322725?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_10959450_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_10969467.bind(this), this.v_10989510.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_10979491_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_10969467.bind(this), this.v_10989510.bind(this)]);

}));







}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}

loadUI() {


this.v_10969467?.();
this.v_10989510?.();
this.v_227322725?.();

}


v_10969467() {
const _call_back = null;

let ui_authify1_uniq_id_v_10959450_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_10959450_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_10959450_1 + ".selected_category");

let v_10959458_1 = this._el.querySelector("#page_client_info42").obj?.key;
let v_10959456_1 = v_10959450_1==v_10959458_1;

if(v_10959456_1){



this._el.classList.add("condition_column_3_v_10969467");

}
else{

this._el.classList.contains("condition_column_3_v_10969467") ? this._el.classList.remove("condition_column_3_v_10969467") : null;

}
}
v_10989510() {
const _call_back = null;

let ui_authify1_uniq_id_v_10979491_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_10979491_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_10979491_1 + ".selected_category");

let v_10979499_1 = this._el.querySelector("#page_client_info42").obj?.key;
let v_10979497_1 = v_10979491_1==v_10979499_1;
let v_10979488_1 = !(v_10979497_1);

if(v_10979488_1){



this._el.classList.add("condition_column_3_v_10989510");

}
else{

this._el.classList.contains("condition_column_3_v_10989510") ? this._el.classList.remove("condition_column_3_v_10989510") : null;

}
}
 v_227322725(){



let ui_authify1_uniq_id_v_227322730_2 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_227322730_2 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_227322730_2 + ".theme");
this._el.style.setProperty("--column_3_v_227322725_background-color", "var(--" + "page" + "-" +v_227322730_2 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column328(column_328){
column_328.obj = new Column328(column_328);


}


class Row329 { // Line_Number: 1102






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row329) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;







appContext.register(this._el, this);




















}































destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row329(row_329){
row_329.obj = new Row329(row_329);


}

class dynamic_Row329{ // Line_Number: 1102
constructor(el){
if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
this.is_infinite_scroll = false;
this.createDynamicLayout();
}
createDynamicLayout(){
if (this.is_infinite_scroll === true) {
return;
}
const tempParent = this._el.parentElement;
const layoutTemp = tempParent.querySelector(".f_Row329");
const oldLayouts = Array.from(this._el.querySelectorAll(":scope > .row.vertical_container"));
for (const el of oldLayouts) {
traverseAndDestroy(el);
}
oldLayouts.forEach(el => el.remove());
let dynamicWid = tempParent.querySelectorAll(":scope > .container.widget_container");

for (const [i, card] of dynamicWid.entries()) {
const layout = layoutTemp.content.firstElementChild.cloneNode(false);
layout.appendChild(card);
this._el.insertBefore(layout, layoutTemp);
card.style.display = "flex";

}

}

}
async function dynamic_f_Row329(row_329){
row_329.obj = new dynamic_Row329(row_329);
}
















class Column337 { // Line_Number: 1128






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column337) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_11369937_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_11399987_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_11369937_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_11369919?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_11399987_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_11399982?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_11369919?.();
this.v_11399982?.();

}



 v_11369919(){


let v_11369928_1 = 1 + "px";
this._el.style.setProperty("--column_1_v_11369919_border-width", v_11369928_1)

this._el.style.setProperty("--column_1_v_11369919_border-style", "solid")


let ui_authify1_uniq_id_v_11369937_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_11369937_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_11369937_1 + ".theme");
this._el.style.setProperty("--column_1_v_11369919_border-color", "var(--" + "border" + "-" +v_11369937_1 + ")")

let v_11369947_1 = 10 + "px";
this._el.style.setProperty("--column_1_v_11369919_border-radius", v_11369947_1)


}
 v_11399982(){



let ui_authify1_uniq_id_v_11399987_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_11399987_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_11399987_1 + ".theme");
this._el.style.setProperty("--column_1_v_11399982_background-color", "var(--" + "button" + "-" +v_11399987_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column337(column_337){
column_337.obj = new Column337(column_337);


}






class Column339 { // Line_Number: 1130






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column339) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_11369937_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_11399987_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_11369937_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_11369919?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_11399987_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_11399982?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_11369919?.();
this.v_11399982?.();

}



 v_11369919(){


let v_11369928_2 = 1 + "px";
this._el.style.setProperty("--column_2_v_11369919_border-width", v_11369928_2)

this._el.style.setProperty("--column_2_v_11369919_border-style", "solid")


let ui_authify1_uniq_id_v_11369937_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_11369937_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_11369937_1 + ".theme");
this._el.style.setProperty("--column_2_v_11369919_border-color", "var(--" + "border" + "-" +v_11369937_1 + ")")

let v_11369947_2 = 10 + "px";
this._el.style.setProperty("--column_2_v_11369919_border-radius", v_11369947_2)


}
 v_11399982(){



let ui_authify1_uniq_id_v_11399987_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_11399987_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_11399987_1 + ".theme");
this._el.style.setProperty("--column_2_v_11399982_background-color", "var(--" + "button" + "-" +v_11399987_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column339(column_339){
column_339.obj = new Column339(column_339);


}








class Row341 { // Line_Number: 1109






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row341) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_114510113_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_114710138_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_114510113_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_114510095?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_114710138_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_114710133?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_114510095?.();
this.v_114710133?.();

}



 v_114510095(){


let v_114510104_1 = 1 + "px";
this._el.style.setProperty("--row_3_v_114510095_border-width", v_114510104_1)

this._el.style.setProperty("--row_3_v_114510095_border-style", "solid")


let ui_authify1_uniq_id_v_114510113_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_114510113_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_114510113_1 + ".theme");
this._el.style.setProperty("--row_3_v_114510095_border-color", "var(--" + "border" + "-" +v_114510113_1 + ")")

let v_114510123_1 = 10 + "px";
this._el.style.setProperty("--row_3_v_114510095_border-radius", v_114510123_1)


}
 v_114710133(){



let ui_authify1_uniq_id_v_114710138_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_114710138_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_114710138_1 + ".theme");
this._el.style.setProperty("--row_3_v_114710133_background-color", "var(--" + "container" + "-" +v_114710138_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row341(row_341){
row_341.obj = new Row341(row_341);


}










class Row346 { // Line_Number: 1159






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row346) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_116910427_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_116910427_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_116910422?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_116910422?.();

}



 v_116910422(){



let ui_authify1_uniq_id_v_116910427_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_116910427_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_116910427_1 + ".theme");
this._el.style.setProperty("--row_2_v_116910422_background-color", "var(--" + "page" + "-" +v_116910427_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row346(row_346){
row_346.obj = new Row346(row_346);


}









class Row349 { // Line_Number: 1164






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row349) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_116910427_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_116910427_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_116910422?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_116910422?.();

}



 v_116910422(){



let ui_authify1_uniq_id_v_116910427_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_116910427_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_116910427_1 + ".theme");
this._el.style.setProperty("--row_2_v_116910422_background-color", "var(--" + "page" + "-" +v_116910427_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row349(row_349){
row_349.obj = new Row349(row_349);


}










class Row351 { // Line_Number: 1110






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row351) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;






this._el.addEventListener('scroll', e => _updateLayerInfo_?.(e));

this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_117610578_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_118010615_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_117610578_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_117610560?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_118010615_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_118010610?.bind(this)]);

}));








}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}

loadUI() {



this.v_117610560?.();
this.v_118010610?.();

}



 v_117610560(){


let v_117610569_1 = 1 + "px";
this._el.style.setProperty("--row_4_v_117610560_border-width", v_117610569_1)

this._el.style.setProperty("--row_4_v_117610560_border-style", "solid")


let ui_authify1_uniq_id_v_117610578_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_117610578_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_117610578_1 + ".theme");
this._el.style.setProperty("--row_4_v_117610560_border-color", "var(--" + "border" + "-" +v_117610578_1 + ")")

let v_117610588_1 = 10 + "px";
this._el.style.setProperty("--row_4_v_117610560_border-radius", v_117610588_1)


}
 v_118010610(){



let ui_authify1_uniq_id_v_118010615_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_118010615_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_118010615_1 + ".theme");
this._el.style.setProperty("--row_4_v_118010610_background-color", "var(--" + "container" + "-" +v_118010615_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row351(row_351){
row_351.obj = new Row351(row_351);


}









class Row355 { // Line_Number: 1183






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row355) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;






this._el.addEventListener('scroll', e => _updateLayerInfo_?.(e));



appContext.register(this._el, this);




















}































destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row355(row_355){
row_355.obj = new Row355(row_355);


}


class Row356 { // Line_Number: 1186






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row356) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;





this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_119910865_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_120010884_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_119910865_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_119910847?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_120010884_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_120010879?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_119910847?.();
this.v_120010879?.();

}



 v_119910847(){


let v_119910856_1 = 1 + "px";
this._el.style.setProperty("--row_1_v_119910847_border-width", v_119910856_1)

this._el.style.setProperty("--row_1_v_119910847_border-style", "solid")


let ui_authify1_uniq_id_v_119910865_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_119910865_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_119910865_1 + ".theme");
this._el.style.setProperty("--row_1_v_119910847_border-color", "var(--" + "border" + "-" +v_119910865_1 + ")")

let v_119910875_1 = 10 + "px";
this._el.style.setProperty("--row_1_v_119910847_border-radius", v_119910875_1)


}
 v_120010879(){



let ui_authify1_uniq_id_v_120010884_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_120010884_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_120010884_1 + ".theme");
this._el.style.setProperty("--row_1_v_120010879_background-color", "var(--" + "page" + "-" +v_120010884_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row356(row_356){
row_356.obj = new Row356(row_356);


}

class dynamic_Row356{ // Line_Number: 1186
constructor(el){
if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
this.is_infinite_scroll = false;
this.createDynamicLayout();
}
createDynamicLayout(){
if (this.is_infinite_scroll === true) {
return;
}
const tempParent = this._el.parentElement;
const layoutTemp = tempParent.querySelector(".f_Row356");
const oldLayouts = Array.from(this._el.querySelectorAll(":scope > .row.horizontal_container"));
for (const el of oldLayouts) {
traverseAndDestroy(el);
}
oldLayouts.forEach(el => el.remove());
let dynamicWid = tempParent.querySelectorAll(":scope > .container.widget_container");

for (const [i, card] of dynamicWid.entries()) {
const layout = layoutTemp.content.firstElementChild.cloneNode(false);
layout.appendChild(card);
this._el.insertBefore(layout, layoutTemp);
card.style.display = "flex";

}

}

}
async function dynamic_f_Row356(row_356){
row_356.obj = new dynamic_Row356(row_356);
}







class Column360 { // Line_Number: 1216






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column360) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_121611024_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_121611024_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_121611019?.bind(this)]);

}));








}
initUI() {
const _call_back = null;










this._subscribe();
this.loadUI();




}

loadUI() {



this.v_121611019?.();

}



 v_121611019(){



let ui_authify1_uniq_id_v_121611024_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_121611024_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_121611024_1 + ".theme");
this._el.style.setProperty("--column_1_v_121611019_background-color", "var(--" + "container" + "-" +v_121611024_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column360(column_360){
column_360.obj = new Column360(column_360);


}






class Column362 { // Line_Number: 1223






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column362) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);





















this.cb_v_122611150 = this.v_122611150?.bind(this);
this.cb_v_122811180 = this.v_122811180?.bind(this);

}











initUI() {
const _call_back = null;











this.loadUI();




}

loadUI() {


this.v_122611150?.();
this.v_122811180?.();


}


v_122611150() {
const _call_back = null;

let v_122511143_1 = this._el.closest("#container_all_projects72").obj.key;

let v_122511146_1 = v_122511143_1?.is_valid;




v_122511143_1?.is_validCB(this.cb_v_122611150);
if(v_122511146_1){



this._el.classList.add("condition_column_1_v_122611150");

}
else{

this._el.classList.contains("condition_column_1_v_122611150") ? this._el.classList.remove("condition_column_1_v_122611150") : null;

}
}
v_122811180() {
const _call_back = null;

let v_122711171_1 = this._el.closest("#container_all_projects72").obj.key;

let v_122711174_1 = v_122711171_1?.is_valid;




let v_122711168_1 = !(v_122711174_1);
v_122711171_1?.is_validCB(this.cb_v_122811180);
if(v_122711168_1){



this._el.classList.add("condition_column_1_v_122811180");

}
else{

this._el.classList.contains("condition_column_1_v_122811180") ? this._el.classList.remove("condition_column_1_v_122811180") : null;

}
}



















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column362(column_362){
column_362.obj = new Column362(column_362);


}









class Layout364 { // Line_Number: 1112






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Layout364) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);














appContext._layered_elements_.push(this);





}










_subscribe() {

let v_123611307_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_123611311_1 = v_123611307_1.__uniq_id;
let v_123811334_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_123811338_1 = v_123811334_1.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_123611311_1 + ".open_edit_client_form", (data) => {
this._renderQueue.enqueue([this.v_123711315.bind(this), this.v_123911344.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_123811338_1 + ".open_edit_client_form", (data) => {
this._renderQueue.enqueue([this.v_123711315.bind(this), this.v_123911344.bind(this)]);

}));







}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}
layeredElementUpdateUI(initial = false) {
let v_124211370_1 = appContext.rootElement.querySelector(".layout.authify.horizontal_container");
let layout_reference_rect_ = v_124211370_1.getBoundingClientRect();
const unscaledLeft = layout_reference_rect_.left / appContext._zoom_factor_;this._el.style.left = `${unscaledLeft}px`;
const unscaledTop  = layout_reference_rect_.top / appContext._zoom_factor_;this._el.style.top = `${unscaledTop}px`;

this._el.style.position = 'fixed';
if(initial){
this._el.style.zIndex = (isNaN(+getComputedStyle(v_124211370_1).zIndex) ? 0 : +getComputedStyle(v_124211370_1).zIndex) + 1;
}
updateZIndex();
}
loadUI() {


this.v_123711315?.();
this.v_123911344?.();


}


v_123711315() {
const _call_back = null;
let v_123611307_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_123611311_1 = v_123611307_1.__uniq_id;
let v_123611311_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_123611311_1 + ".open_edit_client_form");

if(v_123611311_1){



this._el.classList.add("condition_layout_1_v_123711315");

}
else{

this._el.classList.contains("condition_layout_1_v_123711315") ? this._el.classList.remove("condition_layout_1_v_123711315") : null;

}
}
v_123911344() {
const _call_back = null;
let v_123811334_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_123811338_1 = v_123811334_1.__uniq_id;
let v_123811338_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_123811338_1 + ".open_edit_client_form");
let v_123811331_1 = !(v_123811338_1);

if(v_123811331_1){



this._el.classList.add("condition_layout_1_v_123911344");

}
else{

this._el.classList.contains("condition_layout_1_v_123911344") ? this._el.classList.remove("condition_layout_1_v_123911344") : null;

}
}



















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Layout364(layout_364){
layout_364.obj = new Layout364(layout_364);


}


class Column365 { // Line_Number: 1246






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column365) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_124911452_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_124911452_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_124911447?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_124911447?.();

}



 v_124911447(){



let ui_authify1_uniq_id_v_124911452_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_124911452_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_124911452_1 + ".theme");
this._el.style.setProperty("--column_1_v_124911447_background-color", "var(--" + "page" + "-" +v_124911452_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column365(column_365){
column_365.obj = new Column365(column_365);


}





class Row367 { // Line_Number: 1251






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row367) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_127911923_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_128011955_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_127911923_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_127911918?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_128011955_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_128011931?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_127911918?.();
this.v_128011931?.();

}



 v_127911918(){



let ui_authify1_uniq_id_v_127911923_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_127911923_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_127911923_1 + ".theme");
this._el.style.setProperty("--row_2_v_127911918_background-color", "var(--" + "container" + "-" +v_127911923_1 + ")");



}
 v_128011931(){


let v_128011940_1 = 1 + "px";
this._el.style.setProperty("--row_2_v_128011931_border-width", v_128011940_1)

this._el.style.setProperty("--row_2_v_128011931_border-style", "solid")


let ui_authify1_uniq_id_v_128011955_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_128011955_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_128011955_1 + ".theme");
this._el.style.setProperty("--row_2_v_128011931_border-color", "var(--" + "border" + "-" +v_128011955_1 + ")")

let v_128011946_1 = 10 + "px";
this._el.style.setProperty("--row_2_v_128011931_border-radius", v_128011946_1)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row367(row_367){
row_367.obj = new Row367(row_367);


}







class Row369 { // Line_Number: 1254






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row369) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_125511518_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_125611550_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_125511518_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_125511513?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_125611550_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_125611526?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_125511513?.();
this.v_125611526?.();

}



 v_125511513(){



let ui_authify1_uniq_id_v_125511518_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_125511518_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_125511518_1 + ".theme");
this._el.style.setProperty("--row_4_v_125511513_background-color", "var(--" + "container" + "-" +v_125511518_1 + ")");



}
 v_125611526(){


let v_125611535_1 = 1 + "px";
this._el.style.setProperty("--row_4_v_125611526_border-width", v_125611535_1)

this._el.style.setProperty("--row_4_v_125611526_border-style", "solid")


let ui_authify1_uniq_id_v_125611550_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_125611550_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_125611550_1 + ".theme");
this._el.style.setProperty("--row_4_v_125611526_border-color", "var(--" + "border" + "-" +v_125611550_1 + ")")

let v_125611541_1 = 10 + "px";
this._el.style.setProperty("--row_4_v_125611526_border-radius", v_125611541_1)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row369(row_369){
row_369.obj = new Row369(row_369);


}




class Row370 { // Line_Number: 1260






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row370) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_126511684_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_126811723_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_126911755_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_126511684_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_126511679?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_126811723_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_126811718?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_126911755_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_126911731?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_126511679?.();
this.v_126811718?.();
this.v_126911731?.();

}



 v_126511679(){



let ui_authify1_uniq_id_v_126511684_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_126511684_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_126511684_1 + ".theme");
this._el.style.setProperty("--row_5_v_126511679_color", "var(--" + "font_color" + "-" +v_126511684_1 + ")");



}
 v_126811718(){



let ui_authify1_uniq_id_v_126811723_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_126811723_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_126811723_1 + ".theme");
this._el.style.setProperty("--row_5_v_126811718_background-color", "var(--" + "page" + "-" +v_126811723_1 + ")");



}
 v_126911731(){


let v_126911740_1 = 0 + "px";
this._el.style.setProperty("--row_5_v_126911731_border-width", v_126911740_1)

this._el.style.setProperty("--row_5_v_126911731_border-style", "solid")


let ui_authify1_uniq_id_v_126911755_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_126911755_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_126911755_1 + ".theme");
this._el.style.setProperty("--row_5_v_126911731_border-color", "var(--" + "border" + "-" +v_126911755_1 + ")")

let v_126911746_1 = 10 + "px";
this._el.style.setProperty("--row_5_v_126911731_border-radius", v_126911746_1)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row370(row_370){
row_370.obj = new Row370(row_370);


}


class Column371 { // Line_Number: 1272






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column371) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_128912172_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_128912172_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_128912167?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_128912167?.();

}



 v_128912167(){



let ui_authify1_uniq_id_v_128912172_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_128912172_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_128912172_1 + ".theme");
this._el.style.setProperty("--column_1_v_128912167_background-color", "var(--" + "button" + "-" +v_128912172_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column371(column_371){
column_371.obj = new Column371(column_371);


}






class Column373 { // Line_Number: 1274






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column373) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_128912172_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_128912172_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_128912167?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_128912167?.();

}



 v_128912167(){



let ui_authify1_uniq_id_v_128912172_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_128912172_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_128912172_1 + ".theme");
this._el.style.setProperty("--column_2_v_128912167_background-color", "var(--" + "button" + "-" +v_128912172_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column373(column_373){
column_373.obj = new Column373(column_373);


}












class Column375 { // Line_Number: 2271






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column375) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 4;





this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_227322730_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_218221709_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_218421750_1 = document.getElementById("ui_authify1").obj.__uniq_id;



this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_227322730_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_227322725?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_218221709_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_218321726.bind(this), this.v_218521769.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_218421750_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_218321726.bind(this), this.v_218521769.bind(this)]);

}));







}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {


this.v_218321726?.();
this.v_218521769?.();
this.v_227322725?.();

}


v_218321726() {
const _call_back = null;

let ui_authify1_uniq_id_v_218221709_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_218221709_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_218221709_1 + ".selected_category");

let v_218221717_1 = this._el.querySelector("#page_log78").obj?.key;
let v_218221715_1 = v_218221709_1==v_218221717_1;

if(v_218221715_1){



this._el.classList.add("condition_column_4_v_218321726");

}
else{

this._el.classList.contains("condition_column_4_v_218321726") ? this._el.classList.remove("condition_column_4_v_218321726") : null;

}
}
v_218521769() {
const _call_back = null;

let ui_authify1_uniq_id_v_218421750_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_218421750_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_218421750_1 + ".selected_category");

let v_218421758_1 = this._el.querySelector("#page_log78").obj?.key;
let v_218421756_1 = v_218421750_1==v_218421758_1;
let v_218421747_1 = !(v_218421756_1);

if(v_218421747_1){



this._el.classList.add("condition_column_4_v_218521769");

}
else{

this._el.classList.contains("condition_column_4_v_218521769") ? this._el.classList.remove("condition_column_4_v_218521769") : null;

}
}
 v_227322725(){



let ui_authify1_uniq_id_v_227322730_3 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_227322730_3 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_227322730_3 + ".theme");
this._el.style.setProperty("--column_4_v_227322725_background-color", "var(--" + "page" + "-" +v_227322730_3 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column375(column_375){
column_375.obj = new Column375(column_375);


}
























class Row384 { // Line_Number: 2213






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row384) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;






this._el.addEventListener('scroll', e => _updateLayerInfo_?.(e));



appContext.register(this._el, this);




















}































destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row384(row_384){
row_384.obj = new Row384(row_384);


}


class Row385 { // Line_Number: 2220






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row385) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;





this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_224422403_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_224422403_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_224422398?.bind(this)]);

}));








}
initUI() {
const _call_back = null;














this._subscribe();
this.loadUI();




}

loadUI() {



this.v_224422398?.();

}



 v_224422398(){



let ui_authify1_uniq_id_v_224422403_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_224422403_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_224422403_1 + ".theme");
this._el.style.setProperty("--row_1_v_224422398_background-color", "var(--" + "container" + "-" +v_224422403_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row385(row_385){
row_385.obj = new Row385(row_385);


}

class dynamic_Row385{ // Line_Number: 2220
constructor(el){
if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
this.is_infinite_scroll = false;
this.createDynamicLayout();
}
createDynamicLayout(){
if (this.is_infinite_scroll === true) {
return;
}
const tempParent = this._el.parentElement;
const layoutTemp = tempParent.querySelector(".f_Row385");
const oldLayouts = Array.from(this._el.querySelectorAll(":scope > .row.horizontal_container"));
for (const el of oldLayouts) {
traverseAndDestroy(el);
}
oldLayouts.forEach(el => el.remove());
let dynamicWid = tempParent.querySelectorAll(":scope > .container.widget_container");

for (const [i, card] of dynamicWid.entries()) {
const layout = layoutTemp.content.firstElementChild.cloneNode(false);
layout.appendChild(card);
this._el.insertBefore(layout, layoutTemp);
card.style.display = "flex";

}

}

}
async function dynamic_f_Row385(row_385){
row_385.obj = new dynamic_Row385(row_385);
}

class Column386 { // Line_Number: 2223






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column386) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_222322141_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_222322141_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_222322136?.bind(this)]);

}));








}
initUI() {
const _call_back = null;










this._subscribe();
this.loadUI();




}

loadUI() {



this.v_222322136?.();

}



 v_222322136(){



let ui_authify1_uniq_id_v_222322141_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_222322141_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_222322141_1 + ".theme");
this._el.style.setProperty("--column_1_v_222322136_color", "var(--" + "button" + "-" +v_222322141_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column386(column_386){
column_386.obj = new Column386(column_386);


}
















class Column390 { // Line_Number: 2271






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column390) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 5;



this._el.addEventListener('scroll', e => _updateLayerInfo_?.(e));

this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_227322730_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_177017450_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_177217491_1 = document.getElementById("ui_authify1").obj.__uniq_id;



this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_227322730_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_227322725?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_177017450_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_177117467.bind(this), this.v_177317510.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_177217491_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_177117467.bind(this), this.v_177317510.bind(this)]);

}));







}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}

loadUI() {


this.v_177117467?.();
this.v_177317510?.();
this.v_227322725?.();

}


v_177117467() {
const _call_back = null;

let ui_authify1_uniq_id_v_177017450_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_177017450_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_177017450_1 + ".selected_category");

let v_177017458_1 = this._el.querySelector("#page_dashboard92").obj?.key;
let v_177017456_1 = v_177017450_1==v_177017458_1;

if(v_177017456_1){



this._el.classList.add("condition_column_5_v_177117467");

}
else{

this._el.classList.contains("condition_column_5_v_177117467") ? this._el.classList.remove("condition_column_5_v_177117467") : null;

}
}
v_177317510() {
const _call_back = null;

let ui_authify1_uniq_id_v_177217491_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_177217491_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_177217491_1 + ".selected_category");

let v_177217499_1 = this._el.querySelector("#page_dashboard92").obj?.key;
let v_177217497_1 = v_177217491_1==v_177217499_1;
let v_177217488_1 = !(v_177217497_1);

if(v_177217488_1){



this._el.classList.add("condition_column_5_v_177317510");

}
else{

this._el.classList.contains("condition_column_5_v_177317510") ? this._el.classList.remove("condition_column_5_v_177317510") : null;

}
}
 v_227322725(){



let ui_authify1_uniq_id_v_227322730_4 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_227322730_4 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_227322730_4 + ".theme");
this._el.style.setProperty("--column_5_v_227322725_background-color", "var(--" + "page" + "-" +v_227322730_4 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column390(column_390){
column_390.obj = new Column390(column_390);


}













class Row396 { // Line_Number: 1781






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row396) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;







appContext.register(this._el, this);




















}































destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row396(row_396){
row_396.obj = new Row396(row_396);


}

class dynamic_Row396{ // Line_Number: 1781
constructor(el){
if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
this.is_infinite_scroll = false;
this.createDynamicLayout();
}
createDynamicLayout(){
if (this.is_infinite_scroll === true) {
return;
}
const tempParent = this._el.parentElement;
const layoutTemp = tempParent.querySelector(".f_Row396");
const oldLayouts = Array.from(this._el.querySelectorAll(":scope > .row.horizontal_container"));
for (const el of oldLayouts) {
traverseAndDestroy(el);
}
oldLayouts.forEach(el => el.remove());
let dynamicWid = tempParent.querySelectorAll(":scope > .container.widget_container");

for (const [i, card] of dynamicWid.entries()) {
const layout = layoutTemp.content.firstElementChild.cloneNode(false);
layout.appendChild(card);
this._el.insertBefore(layout, layoutTemp);
card.style.display = "flex";

}

}

}
async function dynamic_f_Row396(row_396){
row_396.obj = new dynamic_Row396(row_396);
}

class Column397 { // Line_Number: 1814




#pressed;
#hovered;
constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column397) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);


this._onClick = this._onClick.bind(this);
this._el.addEventListener('click', this._onClick);

this._onHover = this._onHover.bind(this);
this._el.addEventListener('mouseenter', this._onHover);
this._onHoverExit = this._onHoverExit.bind(this);
this._el.addEventListener('mouseleave', this._onHoverExit);














}










_subscribe() {

let ui_authify1_uniq_id_v_206320075_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_206820137_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_206920153_1 = document.getElementById("ui_authify1").obj.__uniq_id;


let ui_authify1_uniq_id_v_216921658_1 = document.getElementById("ui_authify1").obj.__uniq_id;


this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_206320075_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_206320063?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_206820137_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_206820132?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_206920153_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_206920148?.bind(this)]);

}));

this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_216921658_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_216921648.bind(this)]);

}));

this._unsubscribeFns.push(
this._store.subscribe("column_397." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));
this._unsubscribeFns.push(
this._store.subscribe("column_397." + this.__uniq_id + ".hovered", (data) => {
this.#hovered = data;
this._renderQueue.enqueue([this.v_216921648.bind(this)]);

}));



}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("column_397." + this.__uniq_id + ".pressed", this.#pressed);
const column_397_pressed_url_value = getValueFromUrl("column_397." + this.__uniq_id + ".pressed");
if(this._store.getState("column_397." + this.__uniq_id + ".pressed") === undefined){
const effective_value = column_397_pressed_url_value !== undefined ? column_397_pressed_url_value : this.#pressed;
this._store.setState("column_397." + this.__uniq_id + ".pressed", effective_value);
}
this.#hovered = false;
this._store.registerSchema("column_397." + this.__uniq_id + ".hovered", this.#hovered);
const column_397_hovered_url_value = getValueFromUrl("column_397." + this.__uniq_id + ".hovered");
if(this._store.getState("column_397." + this.__uniq_id + ".hovered") === undefined){
const effective_value = column_397_hovered_url_value !== undefined ? column_397_hovered_url_value : this.#hovered;
this._store.setState("column_397." + this.__uniq_id + ".hovered", effective_value);
}









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_216921648?.();
this.v_206320063?.();
this.v_206820132?.();
this.v_206920148?.();

}


v_216921648() {
const _call_back = null;


if(this.#hovered){






let ui_authify1_uniq_id_v_216921658_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_216921658_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_216921658_1 + ".theme");
this._el.style.setProperty("--column_1_v_216921653_border-color", "var(--" + "button" + "-" +v_216921658_1 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_column_1_v_216921648");

}
else{

this._el.classList.contains("condition_column_1_v_216921648") ? this._el.classList.remove("condition_column_1_v_216921648") : null;

}
}
 v_206320063(){


let v_206320085_1 = 1 + "px";
this._el.style.setProperty("--column_1_v_206320063_border-width", v_206320085_1)

this._el.style.setProperty("--column_1_v_206320063_border-style", "solid")


let ui_authify1_uniq_id_v_206320075_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_206320075_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_206320075_1 + ".theme");
this._el.style.setProperty("--column_1_v_206320063_border-color", "var(--" + "border" + "-" +v_206320075_1 + ")")



}
 v_206820132(){



let ui_authify1_uniq_id_v_206820137_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_206820137_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_206820137_1 + ".theme");
this._el.style.setProperty("--column_1_v_206820132_background-color", "var(--" + "container" + "-" +v_206820137_1 + ")");



}
 v_206920148(){



let ui_authify1_uniq_id_v_206920153_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_206920153_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_206920153_1 + ".theme");
this._el.style.setProperty("--column_1_v_206920148_color", "var(--" + "font_color" + "-" +v_206920153_1 + ")");



}




_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("column_397." + this.__uniq_id + ".pressed", true);

let v_217121670_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_217121674_1 = v_217121670_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_217121674_1 + ".selected_category","clients");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}
_onHover(){
const _call_back = null;
this._store.setState("column_397." + this.__uniq_id + ".hovered", true);


}
_onHoverExit(){
const _call_back = null;
this._store.setState("column_397." + this.__uniq_id + ".hovered", false);

}

_onMouseOffClick(){
const _call_back = null;
this._store.setState("column_397." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);


this._el.removeEventListener('mouseenter', this._onHover);

this._el.removeEventListener('mouseleave', this._onHoverExit);









this._store.deleteState("column_397." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("column_397." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column397(column_397){
column_397.obj = new Column397(column_397);


}



















class Column404 { // Line_Number: 1824




#pressed;
#hovered;
constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column404) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);


this._onClick = this._onClick.bind(this);
this._el.addEventListener('click', this._onClick);

this._onHover = this._onHover.bind(this);
this._el.addEventListener('mouseenter', this._onHover);
this._onHoverExit = this._onHoverExit.bind(this);
this._el.addEventListener('mouseleave', this._onHoverExit);














}










_subscribe() {

let ui_authify1_uniq_id_v_206320075_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_206820137_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_206920153_1 = document.getElementById("ui_authify1").obj.__uniq_id;


let ui_authify1_uniq_id_v_216921658_1 = document.getElementById("ui_authify1").obj.__uniq_id;


this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_206320075_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_206320063?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_206820137_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_206820132?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_206920153_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_206920148?.bind(this)]);

}));

this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_216921658_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_216921648.bind(this)]);

}));

this._unsubscribeFns.push(
this._store.subscribe("column_404." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));
this._unsubscribeFns.push(
this._store.subscribe("column_404." + this.__uniq_id + ".hovered", (data) => {
this.#hovered = data;
this._renderQueue.enqueue([this.v_216921648.bind(this)]);

}));



}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("column_404." + this.__uniq_id + ".pressed", this.#pressed);
const column_404_pressed_url_value = getValueFromUrl("column_404." + this.__uniq_id + ".pressed");
if(this._store.getState("column_404." + this.__uniq_id + ".pressed") === undefined){
const effective_value = column_404_pressed_url_value !== undefined ? column_404_pressed_url_value : this.#pressed;
this._store.setState("column_404." + this.__uniq_id + ".pressed", effective_value);
}
this.#hovered = false;
this._store.registerSchema("column_404." + this.__uniq_id + ".hovered", this.#hovered);
const column_404_hovered_url_value = getValueFromUrl("column_404." + this.__uniq_id + ".hovered");
if(this._store.getState("column_404." + this.__uniq_id + ".hovered") === undefined){
const effective_value = column_404_hovered_url_value !== undefined ? column_404_hovered_url_value : this.#hovered;
this._store.setState("column_404." + this.__uniq_id + ".hovered", effective_value);
}








this._subscribe();
this.loadUI();




}

loadUI() {


this.v_216921648?.();
this.v_206320063?.();
this.v_206820132?.();
this.v_206920148?.();

}


v_216921648() {
const _call_back = null;


if(this.#hovered){






let ui_authify1_uniq_id_v_216921658_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_216921658_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_216921658_1 + ".theme");
this._el.style.setProperty("--column_2_v_216921653_border-color", "var(--" + "button" + "-" +v_216921658_1 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_column_2_v_216921648");

}
else{

this._el.classList.contains("condition_column_2_v_216921648") ? this._el.classList.remove("condition_column_2_v_216921648") : null;

}
}
 v_206320063(){


let v_206320085_2 = 1 + "px";
this._el.style.setProperty("--column_2_v_206320063_border-width", v_206320085_2)

this._el.style.setProperty("--column_2_v_206320063_border-style", "solid")


let ui_authify1_uniq_id_v_206320075_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_206320075_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_206320075_1 + ".theme");
this._el.style.setProperty("--column_2_v_206320063_border-color", "var(--" + "border" + "-" +v_206320075_1 + ")")



}
 v_206820132(){



let ui_authify1_uniq_id_v_206820137_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_206820137_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_206820137_1 + ".theme");
this._el.style.setProperty("--column_2_v_206820132_background-color", "var(--" + "container" + "-" +v_206820137_1 + ")");



}
 v_206920148(){



let ui_authify1_uniq_id_v_206920153_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_206920153_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_206920153_1 + ".theme");
this._el.style.setProperty("--column_2_v_206920148_color", "var(--" + "font_color" + "-" +v_206920153_1 + ")");



}




_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("column_404." + this.__uniq_id + ".pressed", true);

let v_217121670_2 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_217121674_2 = v_217121670_2.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_217121674_2 + ".selected_category","clients");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}
_onHover(){
const _call_back = null;
this._store.setState("column_404." + this.__uniq_id + ".hovered", true);


}
_onHoverExit(){
const _call_back = null;
this._store.setState("column_404." + this.__uniq_id + ".hovered", false);

}

_onMouseOffClick(){
const _call_back = null;
this._store.setState("column_404." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);


this._el.removeEventListener('mouseenter', this._onHover);

this._el.removeEventListener('mouseleave', this._onHoverExit);









this._store.deleteState("column_404." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("column_404." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column404(column_404){
column_404.obj = new Column404(column_404);


}



















class Column411 { // Line_Number: 1836




#pressed;
#hovered;
constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column411) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);


this._onClick = this._onClick.bind(this);
this._el.addEventListener('click', this._onClick);

this._onHover = this._onHover.bind(this);
this._el.addEventListener('mouseenter', this._onHover);
this._onHoverExit = this._onHoverExit.bind(this);
this._el.addEventListener('mouseleave', this._onHoverExit);














}










_subscribe() {

let ui_authify1_uniq_id_v_206320075_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_206820137_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_206920153_1 = document.getElementById("ui_authify1").obj.__uniq_id;


let ui_authify1_uniq_id_v_216921658_1 = document.getElementById("ui_authify1").obj.__uniq_id;


this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_206320075_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_206320063?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_206820137_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_206820132?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_206920153_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_206920148?.bind(this)]);

}));

this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_216921658_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_216921648.bind(this)]);

}));

this._unsubscribeFns.push(
this._store.subscribe("column_411." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));
this._unsubscribeFns.push(
this._store.subscribe("column_411." + this.__uniq_id + ".hovered", (data) => {
this.#hovered = data;
this._renderQueue.enqueue([this.v_216921648.bind(this)]);

}));



}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("column_411." + this.__uniq_id + ".pressed", this.#pressed);
const column_411_pressed_url_value = getValueFromUrl("column_411." + this.__uniq_id + ".pressed");
if(this._store.getState("column_411." + this.__uniq_id + ".pressed") === undefined){
const effective_value = column_411_pressed_url_value !== undefined ? column_411_pressed_url_value : this.#pressed;
this._store.setState("column_411." + this.__uniq_id + ".pressed", effective_value);
}
this.#hovered = false;
this._store.registerSchema("column_411." + this.__uniq_id + ".hovered", this.#hovered);
const column_411_hovered_url_value = getValueFromUrl("column_411." + this.__uniq_id + ".hovered");
if(this._store.getState("column_411." + this.__uniq_id + ".hovered") === undefined){
const effective_value = column_411_hovered_url_value !== undefined ? column_411_hovered_url_value : this.#hovered;
this._store.setState("column_411." + this.__uniq_id + ".hovered", effective_value);
}








this._subscribe();
this.loadUI();




}

loadUI() {


this.v_216921648?.();
this.v_206320063?.();
this.v_206820132?.();
this.v_206920148?.();

}


v_216921648() {
const _call_back = null;


if(this.#hovered){






let ui_authify1_uniq_id_v_216921658_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_216921658_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_216921658_1 + ".theme");
this._el.style.setProperty("--column_3_v_216921653_border-color", "var(--" + "button" + "-" +v_216921658_1 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_column_3_v_216921648");

}
else{

this._el.classList.contains("condition_column_3_v_216921648") ? this._el.classList.remove("condition_column_3_v_216921648") : null;

}
}
 v_206320063(){


let v_206320085_3 = 1 + "px";
this._el.style.setProperty("--column_3_v_206320063_border-width", v_206320085_3)

this._el.style.setProperty("--column_3_v_206320063_border-style", "solid")


let ui_authify1_uniq_id_v_206320075_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_206320075_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_206320075_1 + ".theme");
this._el.style.setProperty("--column_3_v_206320063_border-color", "var(--" + "border" + "-" +v_206320075_1 + ")")



}
 v_206820132(){



let ui_authify1_uniq_id_v_206820137_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_206820137_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_206820137_1 + ".theme");
this._el.style.setProperty("--column_3_v_206820132_background-color", "var(--" + "container" + "-" +v_206820137_1 + ")");



}
 v_206920148(){



let ui_authify1_uniq_id_v_206920153_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_206920153_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_206920153_1 + ".theme");
this._el.style.setProperty("--column_3_v_206920148_color", "var(--" + "font_color" + "-" +v_206920153_1 + ")");



}




_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("column_411." + this.__uniq_id + ".pressed", true);

let v_217121670_3 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_217121674_3 = v_217121670_3.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_217121674_3 + ".selected_category","clients");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}
_onHover(){
const _call_back = null;
this._store.setState("column_411." + this.__uniq_id + ".hovered", true);


}
_onHoverExit(){
const _call_back = null;
this._store.setState("column_411." + this.__uniq_id + ".hovered", false);

}

_onMouseOffClick(){
const _call_back = null;
this._store.setState("column_411." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);


this._el.removeEventListener('mouseenter', this._onHover);

this._el.removeEventListener('mouseleave', this._onHoverExit);









this._store.deleteState("column_411." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("column_411." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column411(column_411){
column_411.obj = new Column411(column_411);


}



















class Column418 { // Line_Number: 1849




#pressed;
#hovered;
constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column418) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);


this._onClick = this._onClick.bind(this);
this._el.addEventListener('click', this._onClick);

this._onHover = this._onHover.bind(this);
this._el.addEventListener('mouseenter', this._onHover);
this._onHoverExit = this._onHoverExit.bind(this);
this._el.addEventListener('mouseleave', this._onHoverExit);














}










_subscribe() {

let ui_authify1_uniq_id_v_206320075_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_206820137_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_206920153_1 = document.getElementById("ui_authify1").obj.__uniq_id;


let ui_authify1_uniq_id_v_216921658_1 = document.getElementById("ui_authify1").obj.__uniq_id;


this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_206320075_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_206320063?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_206820137_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_206820132?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_206920153_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_206920148?.bind(this)]);

}));

this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_216921658_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_216921648.bind(this)]);

}));

this._unsubscribeFns.push(
this._store.subscribe("column_418." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));
this._unsubscribeFns.push(
this._store.subscribe("column_418." + this.__uniq_id + ".hovered", (data) => {
this.#hovered = data;
this._renderQueue.enqueue([this.v_216921648.bind(this)]);

}));



}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("column_418." + this.__uniq_id + ".pressed", this.#pressed);
const column_418_pressed_url_value = getValueFromUrl("column_418." + this.__uniq_id + ".pressed");
if(this._store.getState("column_418." + this.__uniq_id + ".pressed") === undefined){
const effective_value = column_418_pressed_url_value !== undefined ? column_418_pressed_url_value : this.#pressed;
this._store.setState("column_418." + this.__uniq_id + ".pressed", effective_value);
}
this.#hovered = false;
this._store.registerSchema("column_418." + this.__uniq_id + ".hovered", this.#hovered);
const column_418_hovered_url_value = getValueFromUrl("column_418." + this.__uniq_id + ".hovered");
if(this._store.getState("column_418." + this.__uniq_id + ".hovered") === undefined){
const effective_value = column_418_hovered_url_value !== undefined ? column_418_hovered_url_value : this.#hovered;
this._store.setState("column_418." + this.__uniq_id + ".hovered", effective_value);
}









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_216921648?.();
this.v_206320063?.();
this.v_206820132?.();
this.v_206920148?.();

}


v_216921648() {
const _call_back = null;


if(this.#hovered){






let ui_authify1_uniq_id_v_216921658_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_216921658_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_216921658_1 + ".theme");
this._el.style.setProperty("--column_4_v_216921653_border-color", "var(--" + "button" + "-" +v_216921658_1 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_column_4_v_216921648");

}
else{

this._el.classList.contains("condition_column_4_v_216921648") ? this._el.classList.remove("condition_column_4_v_216921648") : null;

}
}
 v_206320063(){


let v_206320085_4 = 1 + "px";
this._el.style.setProperty("--column_4_v_206320063_border-width", v_206320085_4)

this._el.style.setProperty("--column_4_v_206320063_border-style", "solid")


let ui_authify1_uniq_id_v_206320075_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_206320075_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_206320075_1 + ".theme");
this._el.style.setProperty("--column_4_v_206320063_border-color", "var(--" + "border" + "-" +v_206320075_1 + ")")



}
 v_206820132(){



let ui_authify1_uniq_id_v_206820137_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_206820137_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_206820137_1 + ".theme");
this._el.style.setProperty("--column_4_v_206820132_background-color", "var(--" + "container" + "-" +v_206820137_1 + ")");



}
 v_206920148(){



let ui_authify1_uniq_id_v_206920153_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_206920153_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_206920153_1 + ".theme");
this._el.style.setProperty("--column_4_v_206920148_color", "var(--" + "font_color" + "-" +v_206920153_1 + ")");



}




_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("column_418." + this.__uniq_id + ".pressed", true);

let v_217121670_4 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_217121674_4 = v_217121670_4.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_217121674_4 + ".selected_category","clients");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}
_onHover(){
const _call_back = null;
this._store.setState("column_418." + this.__uniq_id + ".hovered", true);


}
_onHoverExit(){
const _call_back = null;
this._store.setState("column_418." + this.__uniq_id + ".hovered", false);

}

_onMouseOffClick(){
const _call_back = null;
this._store.setState("column_418." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);


this._el.removeEventListener('mouseenter', this._onHover);

this._el.removeEventListener('mouseleave', this._onHoverExit);









this._store.deleteState("column_418." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("column_418." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column418(column_418){
column_418.obj = new Column418(column_418);


}






















class Column426 { // Line_Number: 1868






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column426) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_209320533_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_209420559_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_209320533_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_209320528?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_209420559_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_209420541?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_209320528?.();
this.v_209420541?.();

}



 v_209320528(){



let ui_authify1_uniq_id_v_209320533_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_209320533_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_209320533_1 + ".theme");
this._el.style.setProperty("--column_1_v_209320528_background-color", "var(--" + "container" + "-" +v_209320533_1 + ")");



}
 v_209420541(){


let v_209420550_1 = 1 + "px";
this._el.style.setProperty("--column_1_v_209420541_border-width", v_209420550_1)

this._el.style.setProperty("--column_1_v_209420541_border-style", "solid")


let ui_authify1_uniq_id_v_209420559_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_209420559_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_209420559_1 + ".theme");
this._el.style.setProperty("--column_1_v_209420541_border-color", "var(--" + "border" + "-" +v_209420559_1 + ")")



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column426(column_426){
column_426.obj = new Column426(column_426);


}







class Column430 { // Line_Number: 1883






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column430) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;







appContext.register(this._el, this);




















}































destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column430(column_430){
column_430.obj = new Column430(column_430);


}

class dynamic_Column430{ // Line_Number: 1883
constructor(el){
if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
this.is_infinite_scroll = false;
this.createDynamicLayout();
}
createDynamicLayout(){
if (this.is_infinite_scroll === true) {
return;
}
const tempParent = this._el.parentElement;
const layoutTemp = tempParent.querySelector(".f_Column430");
const oldLayouts = Array.from(this._el.querySelectorAll(":scope > .column.horizontal_container"));
for (const el of oldLayouts) {
traverseAndDestroy(el);
}
oldLayouts.forEach(el => el.remove());
let dynamicWid = tempParent.querySelectorAll(":scope > .container.widget_container");

for (const [i, card] of dynamicWid.entries()) {
const layout = layoutTemp.content.firstElementChild.cloneNode(false);
layout.appendChild(card);
this._el.insertBefore(layout, layoutTemp);
card.style.display = "flex";

}

}

}
async function dynamic_f_Column430(column_430){
column_430.obj = new dynamic_Column430(column_430);
}


class Row432 { // Line_Number: 1885






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row432) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_188518443 = this.v_188518443?.bind(this);


}











initUI() {
const _call_back = null;












this.loadUI();




}

loadUI() {



this.v_188518443?.();

}



async  v_188518443(){


let v_188518445_1 = this._el.closest("#container_all_week_activity109").obj.key;

let v_188518448_1 = v_188518445_1?.up_created;
v_188518445_1?.up_createdCB(this.cb_v_188518443);



let v_188518451_1 = v_188518448_1 + "%";
this._el.style.setProperty("--row_1_v_188518443_height", v_188518451_1);
v_188518445_1?.up_createdCB(this.cb_v_188518443);

}


















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row432(row_432){
row_432.obj = new Row432(row_432);


}




class Row433 { // Line_Number: 1887






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row433) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_188718463 = this.v_188718463?.bind(this);


}











initUI() {
const _call_back = null;













this.loadUI();




}

loadUI() {



this.v_188718463?.();

}



async  v_188718463(){


let v_188718465_1 = this._el.closest("#container_all_week_activity109").obj.key;

let v_188718468_1 = v_188718465_1?.created;
v_188718465_1?.createdCB(this.cb_v_188718463);



let v_188718471_1 = v_188718468_1 + "%";
this._el.style.setProperty("--row_2_v_188718463_height", v_188718471_1);
v_188718465_1?.createdCB(this.cb_v_188718463);

}


















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row433(row_433){
row_433.obj = new Row433(row_433);


}






class Row435 { // Line_Number: 1892






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row435) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_189218490 = this.v_189218490?.bind(this);


}











initUI() {
const _call_back = null;












this.loadUI();




}

loadUI() {



this.v_189218490?.();

}



async  v_189218490(){


let v_189218492_1 = this._el.closest("#container_all_week_activity109").obj.key;

let v_189218495_1 = v_189218492_1?.up_regenerated;
v_189218492_1?.up_regeneratedCB(this.cb_v_189218490);



let v_189218498_1 = v_189218495_1 + "%";
this._el.style.setProperty("--row_1_v_189218490_height", v_189218498_1);
v_189218492_1?.up_regeneratedCB(this.cb_v_189218490);

}


















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row435(row_435){
row_435.obj = new Row435(row_435);


}




class Row436 { // Line_Number: 1894






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row436) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_189418510 = this.v_189418510?.bind(this);


}











initUI() {
const _call_back = null;













this.loadUI();




}

loadUI() {



this.v_189418510?.();

}



async  v_189418510(){


let v_189418512_1 = this._el.closest("#container_all_week_activity109").obj.key;

let v_189418515_1 = v_189418512_1?.regenerated;
v_189418512_1?.regeneratedCB(this.cb_v_189418510);



let v_189418518_1 = v_189418515_1 + "%";
this._el.style.setProperty("--row_2_v_189418510_height", v_189418518_1);
v_189418512_1?.regeneratedCB(this.cb_v_189418510);

}


















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row436(row_436){
row_436.obj = new Row436(row_436);


}






class Row438 { // Line_Number: 1899






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row438) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_189918536 = this.v_189918536?.bind(this);


}











initUI() {
const _call_back = null;












this.loadUI();




}

loadUI() {



this.v_189918536?.();

}



async  v_189918536(){


let v_189918538_1 = this._el.closest("#container_all_week_activity109").obj.key;

let v_189918541_1 = v_189918538_1?.up_deleted;
v_189918538_1?.up_deletedCB(this.cb_v_189918536);



let v_189918544_1 = v_189918541_1 + "%";
this._el.style.setProperty("--row_1_v_189918536_height", v_189918544_1);
v_189918538_1?.up_deletedCB(this.cb_v_189918536);

}


















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row438(row_438){
row_438.obj = new Row438(row_438);


}




class Row439 { // Line_Number: 1901






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row439) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_190118556 = this.v_190118556?.bind(this);


}











initUI() {
const _call_back = null;













this.loadUI();




}

loadUI() {



this.v_190118556?.();

}



async  v_190118556(){


let v_190118558_1 = this._el.closest("#container_all_week_activity109").obj.key;

let v_190118561_1 = v_190118558_1?.deleted;
v_190118558_1?.deletedCB(this.cb_v_190118556);



let v_190118564_1 = v_190118561_1 + "%";
this._el.style.setProperty("--row_2_v_190118556_height", v_190118564_1);
v_190118558_1?.deletedCB(this.cb_v_190118556);

}


















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row439(row_439){
row_439.obj = new Row439(row_439);


}


























































class Column458 { // Line_Number: 1945






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column458) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_209320533_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_209420559_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_209320533_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_209320528?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_209420559_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_209420541?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_209320528?.();
this.v_209420541?.();

}



 v_209320528(){



let ui_authify1_uniq_id_v_209320533_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_209320533_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_209320533_1 + ".theme");
this._el.style.setProperty("--column_2_v_209320528_background-color", "var(--" + "container" + "-" +v_209320533_1 + ")");



}
 v_209420541(){


let v_209420550_2 = 1 + "px";
this._el.style.setProperty("--column_2_v_209420541_border-width", v_209420550_2)

this._el.style.setProperty("--column_2_v_209420541_border-style", "solid")


let ui_authify1_uniq_id_v_209420559_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_209420559_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_209420559_1 + ".theme");
this._el.style.setProperty("--column_2_v_209420541_border-color", "var(--" + "border" + "-" +v_209420559_1 + ")")



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column458(column_458){
column_458.obj = new Column458(column_458);


}






class Column461 { // Line_Number: 1950






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column461) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {
let v_195018917_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_195018921_1 = v_195018917_1.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_195018921_1 + ".no_project", (data) => {
this._renderQueue.enqueue([this.v_195018913?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_195018913?.();

}



 v_195018913(){

let v_195018917_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_195018921_1 = v_195018917_1.__uniq_id;
let v_195018921_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_195018921_1 + ".no_project");
let v_195018914_1 = !(v_195018921_1);
this._el.style.setProperty("--column_1_v_195018913_display", v_195018914_1 ? "flex" : "none");
requestAnimationFrame(()=>{_updateLayerInfo_();});


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column461(column_461){
column_461.obj = new Column461(column_461);


}














class Column467 { // Line_Number: 1966






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column467) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {
let v_196719054_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_196719058_1 = v_196719054_1.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_196719058_1 + ".valid_percentage", (data) => {
this._renderQueue.enqueue([this.v_196719052?.bind(this)]);

}));








}
initUI() {
const _call_back = null;










this._subscribe();
this.loadUI();




}

loadUI() {



this.v_196719052?.();

}



 v_196719052(){

let v_196719054_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_196719058_1 = v_196719054_1.__uniq_id;
let v_196719058_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_196719058_1 + ".valid_percentage");
let v_196719061_1 = v_196719058_1 + "%";
this._el.style.setProperty("--column_1_v_196719052_width", v_196719061_1);


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column467(column_467){
column_467.obj = new Column467(column_467);


}




class Column468 { // Line_Number: 1970






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column468) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {
let v_197119086_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_197119090_1 = v_197119086_1.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_197119090_1 + ".expired_percentage", (data) => {
this._renderQueue.enqueue([this.v_197119084?.bind(this)]);

}));








}
initUI() {
const _call_back = null;










this._subscribe();
this.loadUI();




}

loadUI() {



this.v_197119084?.();

}



 v_197119084(){

let v_197119086_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_197119090_1 = v_197119086_1.__uniq_id;
let v_197119090_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_197119090_1 + ".expired_percentage");
let v_197119093_1 = v_197119090_1 + "%";
this._el.style.setProperty("--column_2_v_197119084_width", v_197119093_1);


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column468(column_468){
column_468.obj = new Column468(column_468);


}

















class Column473 { // Line_Number: 1981






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column473) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {
let v_198119185_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_198119189_1 = v_198119185_1.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_198119189_1 + ".no_project", (data) => {
this._renderQueue.enqueue([this.v_198119183?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_198119183?.();

}



 v_198119183(){

let v_198119185_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_198119189_1 = v_198119185_1.__uniq_id;
let v_198119189_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_198119189_1 + ".no_project");
this._el.style.setProperty("--column_2_v_198119183_display", v_198119189_1 ? "flex" : "none");
requestAnimationFrame(()=>{_updateLayerInfo_();});


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column473(column_473){
column_473.obj = new Column473(column_473);


}










class Column476 { // Line_Number: 1995






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column476) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_214521408_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_214621434_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_214521408_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_214521403?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_214621434_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_214621416?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_214521403?.();
this.v_214621416?.();

}



 v_214521403(){



let ui_authify1_uniq_id_v_214521408_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_214521408_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_214521408_1 + ".theme");
this._el.style.setProperty("--column_1_v_214521403_background-color", "var(--" + "container" + "-" +v_214521408_1 + ")");



}
 v_214621416(){


let v_214621425_1 = 1 + "px";
this._el.style.setProperty("--column_1_v_214621416_border-width", v_214621425_1)

this._el.style.setProperty("--column_1_v_214621416_border-style", "solid")


let ui_authify1_uniq_id_v_214621434_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_214621434_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_214621434_1 + ".theme");
this._el.style.setProperty("--column_1_v_214621416_border-color", "var(--" + "border" + "-" +v_214621434_1 + ")")



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column476(column_476){
column_476.obj = new Column476(column_476);


}





class Row478 { // Line_Number: 1997






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row478) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;






this._el.addEventListener('scroll', e => _updateLayerInfo_?.(e));



appContext.register(this._el, this);




















}































destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row478(row_478){
row_478.obj = new Row478(row_478);


}


class Row479 { // Line_Number: 2002






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row479) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;







appContext.register(this._el, this);




















}































destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row479(row_479){
row_479.obj = new Row479(row_479);


}

class dynamic_Row479{ // Line_Number: 2002
constructor(el){
if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
this.is_infinite_scroll = false;
this.createDynamicLayout();
}
createDynamicLayout(){
if (this.is_infinite_scroll === true) {
return;
}
const tempParent = this._el.parentElement;
const layoutTemp = tempParent.querySelector(".f_Row479");
const oldLayouts = Array.from(this._el.querySelectorAll(":scope > .row.horizontal_container"));
for (const el of oldLayouts) {
traverseAndDestroy(el);
}
oldLayouts.forEach(el => el.remove());
let dynamicWid = tempParent.querySelectorAll(":scope > .container.widget_container");

for (const [i, card] of dynamicWid.entries()) {
const layout = layoutTemp.content.firstElementChild.cloneNode(false);
layout.appendChild(card);
this._el.insertBefore(layout, layoutTemp);
card.style.display = "flex";

}

}

}
async function dynamic_f_Row479(row_479){
row_479.obj = new dynamic_Row479(row_479);
}


class Column481 { // Line_Number: 2011






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column481) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_201119454_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_201119454_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_201119449?.bind(this)]);

}));








}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}

loadUI() {



this.v_201119449?.();

}



 v_201119449(){



let ui_authify1_uniq_id_v_201119454_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_201119454_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_201119454_1 + ".theme");
this._el.style.setProperty("--column_1_v_201119449_background-color", "var(--" + "border" + "-" +v_201119454_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column481(column_481){
column_481.obj = new Column481(column_481);


}





















class Column487 { // Line_Number: 2026






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column487) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_214521408_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_214621434_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_214521408_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_214521403?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_214621434_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_214621416?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_214521403?.();
this.v_214621416?.();

}



 v_214521403(){



let ui_authify1_uniq_id_v_214521408_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_214521408_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_214521408_1 + ".theme");
this._el.style.setProperty("--column_2_v_214521403_background-color", "var(--" + "container" + "-" +v_214521408_1 + ")");



}
 v_214621416(){


let v_214621425_2 = 1 + "px";
this._el.style.setProperty("--column_2_v_214621416_border-width", v_214621425_2)

this._el.style.setProperty("--column_2_v_214621416_border-style", "solid")


let ui_authify1_uniq_id_v_214621434_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_214621434_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_214621434_1 + ".theme");
this._el.style.setProperty("--column_2_v_214621416_border-color", "var(--" + "border" + "-" +v_214621434_1 + ")")



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column487(column_487){
column_487.obj = new Column487(column_487);


}






class Column490 { // Line_Number: 2031




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column490) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);


this._onClick = this._onClick.bind(this);
this._el.addEventListener('click', this._onClick);

















}










_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("column_490." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("column_490." + this.__uniq_id + ".pressed", this.#pressed);
const column_490_pressed_url_value = getValueFromUrl("column_490." + this.__uniq_id + ".pressed");
if(this._store.getState("column_490." + this.__uniq_id + ".pressed") === undefined){
const effective_value = column_490_pressed_url_value !== undefined ? column_490_pressed_url_value : this.#pressed;
this._store.setState("column_490." + this.__uniq_id + ".pressed", effective_value);
}






this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("column_490." + this.__uniq_id + ".pressed", true);

let v_3463411_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_3463415_1 = v_3463411_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_3463415_1 + ".selected_category","log");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("column_490." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("column_490." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("column_490." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column490(column_490){
column_490.obj = new Column490(column_490);


}






class Row492 { // Line_Number: 2037






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row492) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;





this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_203919775_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_203919775_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_203919757?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_203919757?.();

}



 v_203919757(){


let v_203919766_1 = 1 + "px";
this._el.style.setProperty("--row_1_v_203919757_border-bottom-width", v_203919766_1)

this._el.style.setProperty("--row_1_v_203919757_border-bottom-style", "solid")


let ui_authify1_uniq_id_v_203919775_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_203919775_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_203919775_1 + ".theme");
this._el.style.setProperty("--row_1_v_203919757_border-bottom-color", "var(--" + "border" + "-" +v_203919775_1 + ")")


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row492(row_492){
row_492.obj = new Row492(row_492);


}

class dynamic_Row492{ // Line_Number: 2037
constructor(el){
if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
this.is_infinite_scroll = false;
this.createDynamicLayout();
}
createDynamicLayout(){
if (this.is_infinite_scroll === true) {
return;
}
const tempParent = this._el.parentElement;
const layoutTemp = tempParent.querySelector(".f_Row492");
const oldLayouts = Array.from(this._el.querySelectorAll(":scope > .row.horizontal_container"));
for (const el of oldLayouts) {
traverseAndDestroy(el);
}
oldLayouts.forEach(el => el.remove());
let dynamicWid = tempParent.querySelectorAll(":scope > .container.widget_container");

for (const [i, card] of dynamicWid.entries()) {
const layout = layoutTemp.content.firstElementChild.cloneNode(false);
layout.appendChild(card);
this._el.insertBefore(layout, layoutTemp);
card.style.display = "flex";

}

}

}
async function dynamic_f_Row492(row_492){
row_492.obj = new dynamic_Row492(row_492);
}


class Column494 { // Line_Number: 2045






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column494) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_204519845_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_204519845_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_204519840?.bind(this)]);

}));








}
initUI() {
const _call_back = null;














this._subscribe();
this.loadUI();




}

loadUI() {



this.v_204519840?.();

}



 v_204519840(){



let ui_authify1_uniq_id_v_204519845_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_204519845_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_204519845_1 + ".theme");
this._el.style.setProperty("--column_1_v_204519840_background-color", "var(--" + "border" + "-" +v_204519845_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column494(column_494){
column_494.obj = new Column494(column_494);


}


















class Column498 { // Line_Number: 2271






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column498) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 6;





this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_227322730_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_228222793_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_228422834_1 = document.getElementById("ui_authify1").obj.__uniq_id;



this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_227322730_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_227322725?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_228222793_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_228322810.bind(this), this.v_228522853.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_228422834_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_228322810.bind(this), this.v_228522853.bind(this)]);

}));







}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {


this.v_228322810?.();
this.v_228522853?.();
this.v_227322725?.();

}


v_228322810() {
const _call_back = null;

let ui_authify1_uniq_id_v_228222793_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_228222793_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_228222793_1 + ".selected_category");

let v_228222801_1 = this._el.querySelector("#page_project_info149").obj?.key;
let v_228222799_1 = v_228222793_1==v_228222801_1;

if(v_228222799_1){



this._el.classList.add("condition_column_6_v_228322810");

}
else{

this._el.classList.contains("condition_column_6_v_228322810") ? this._el.classList.remove("condition_column_6_v_228322810") : null;

}
}
v_228522853() {
const _call_back = null;

let ui_authify1_uniq_id_v_228422834_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_228422834_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_228422834_1 + ".selected_category");

let v_228422842_1 = this._el.querySelector("#page_project_info149").obj?.key;
let v_228422840_1 = v_228422834_1==v_228422842_1;
let v_228422831_1 = !(v_228422840_1);

if(v_228422831_1){



this._el.classList.add("condition_column_6_v_228522853");

}
else{

this._el.classList.contains("condition_column_6_v_228522853") ? this._el.classList.remove("condition_column_6_v_228522853") : null;

}
}
 v_227322725(){



let ui_authify1_uniq_id_v_227322730_5 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_227322730_5 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_227322730_5 + ".theme");
this._el.style.setProperty("--column_6_v_227322725_background-color", "var(--" + "page" + "-" +v_227322730_5 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column498(column_498){
column_498.obj = new Column498(column_498);


}


class Row499 { // Line_Number: 2288






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row499) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;







appContext.register(this._el, this);




















}































destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row499(row_499){
row_499.obj = new Row499(row_499);


}

class dynamic_Row499{ // Line_Number: 2288
constructor(el){
if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
this.is_infinite_scroll = false;
this.createDynamicLayout();
}
createDynamicLayout(){
if (this.is_infinite_scroll === true) {
return;
}
const tempParent = this._el.parentElement;
const layoutTemp = tempParent.querySelector(".f_Row499");
const oldLayouts = Array.from(this._el.querySelectorAll(":scope > .row.vertical_container"));
for (const el of oldLayouts) {
traverseAndDestroy(el);
}
oldLayouts.forEach(el => el.remove());
let dynamicWid = tempParent.querySelectorAll(":scope > .container.widget_container");

for (const [i, card] of dynamicWid.entries()) {
const layout = layoutTemp.content.firstElementChild.cloneNode(false);
layout.appendChild(card);
this._el.insertBefore(layout, layoutTemp);
card.style.display = "flex";

}

}

}
async function dynamic_f_Row499(row_499){
row_499.obj = new dynamic_Row499(row_499);
}

class Row500 { // Line_Number: 2292






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row500) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_235923817_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_236023836_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_235923817_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_235923799?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_236023836_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_236023831?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_235923799?.();
this.v_236023831?.();

}



 v_235923799(){


let v_235923808_1 = 1 + "px";
this._el.style.setProperty("--row_1_v_235923799_border-width", v_235923808_1)

this._el.style.setProperty("--row_1_v_235923799_border-style", "solid")


let ui_authify1_uniq_id_v_235923817_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_235923817_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_235923817_1 + ".theme");
this._el.style.setProperty("--row_1_v_235923799_border-color", "var(--" + "border" + "-" +v_235923817_1 + ")")

let v_235923827_1 = 10 + "px";
this._el.style.setProperty("--row_1_v_235923799_border-radius", v_235923827_1)


}
 v_236023831(){



let ui_authify1_uniq_id_v_236023836_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_236023836_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_236023836_1 + ".theme");
this._el.style.setProperty("--row_1_v_236023831_background-color", "var(--" + "container" + "-" +v_236023836_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row500(row_500){
row_500.obj = new Row500(row_500);


}













class Column507 { // Line_Number: 2305






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column507) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);





















this.cb_v_230923110 = this.v_230923110?.bind(this);
this.cb_v_231123140 = this.v_231123140?.bind(this);

}











initUI() {
const _call_back = null;












this.loadUI();




}

loadUI() {


this.v_230923110?.();
this.v_231123140?.();


}


v_230923110() {
const _call_back = null;

let v_230823103_1 = this._el.closest("#container_current_project150").obj.key;

let v_230823106_1 = v_230823103_1?.is_valid;




v_230823103_1?.is_validCB(this.cb_v_230923110);
if(v_230823106_1){



this._el.classList.add("condition_column_2_v_230923110");

}
else{

this._el.classList.contains("condition_column_2_v_230923110") ? this._el.classList.remove("condition_column_2_v_230923110") : null;

}
}
v_231123140() {
const _call_back = null;

let v_231023131_1 = this._el.closest("#container_current_project150").obj.key;

let v_231023134_1 = v_231023131_1?.is_valid;




let v_231023128_1 = !(v_231023134_1);
v_231023131_1?.is_validCB(this.cb_v_231123140);
if(v_231023128_1){



this._el.classList.add("condition_column_2_v_231123140");

}
else{

this._el.classList.contains("condition_column_2_v_231123140") ? this._el.classList.remove("condition_column_2_v_231123140") : null;

}
}



















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column507(column_507){
column_507.obj = new Column507(column_507);


}










class Column510 { // Line_Number: 2316






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column510) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_234923638_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_235223688_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_234923638_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_234923620?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_235223688_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_235223683?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_234923620?.();
this.v_235223683?.();

}



 v_234923620(){


let v_234923629_1 = 1 + "px";
this._el.style.setProperty("--column_1_v_234923620_border-width", v_234923629_1)

this._el.style.setProperty("--column_1_v_234923620_border-style", "solid")


let ui_authify1_uniq_id_v_234923638_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_234923638_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_234923638_1 + ".theme");
this._el.style.setProperty("--column_1_v_234923620_border-color", "var(--" + "border" + "-" +v_234923638_1 + ")")

let v_234923648_1 = 10 + "px";
this._el.style.setProperty("--column_1_v_234923620_border-radius", v_234923648_1)


}
 v_235223683(){



let ui_authify1_uniq_id_v_235223688_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_235223688_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_235223688_1 + ".theme");
this._el.style.setProperty("--column_1_v_235223683_background-color", "var(--" + "button" + "-" +v_235223688_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column510(column_510){
column_510.obj = new Column510(column_510);


}






class Column512 { // Line_Number: 2318






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column512) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_234923638_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_235223688_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_234923638_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_234923620?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_235223688_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_235223683?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_234923620?.();
this.v_235223683?.();

}



 v_234923620(){


let v_234923629_2 = 1 + "px";
this._el.style.setProperty("--column_2_v_234923620_border-width", v_234923629_2)

this._el.style.setProperty("--column_2_v_234923620_border-style", "solid")


let ui_authify1_uniq_id_v_234923638_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_234923638_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_234923638_1 + ".theme");
this._el.style.setProperty("--column_2_v_234923620_border-color", "var(--" + "border" + "-" +v_234923638_1 + ")")

let v_234923648_2 = 10 + "px";
this._el.style.setProperty("--column_2_v_234923620_border-radius", v_234923648_2)


}
 v_235223683(){



let ui_authify1_uniq_id_v_235223688_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_235223688_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_235223688_1 + ".theme");
this._el.style.setProperty("--column_2_v_235223683_background-color", "var(--" + "button" + "-" +v_235223688_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column512(column_512){
column_512.obj = new Column512(column_512);


}









class Row514 { // Line_Number: 2320






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row514) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_235923817_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_236023836_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_235923817_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_235923799?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_236023836_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_236023831?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_235923799?.();
this.v_236023831?.();

}



 v_235923799(){


let v_235923808_2 = 1 + "px";
this._el.style.setProperty("--row_2_v_235923799_border-width", v_235923808_2)

this._el.style.setProperty("--row_2_v_235923799_border-style", "solid")


let ui_authify1_uniq_id_v_235923817_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_235923817_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_235923817_1 + ".theme");
this._el.style.setProperty("--row_2_v_235923799_border-color", "var(--" + "border" + "-" +v_235923817_1 + ")")

let v_235923827_2 = 10 + "px";
this._el.style.setProperty("--row_2_v_235923799_border-radius", v_235923827_2)


}
 v_236023831(){



let ui_authify1_uniq_id_v_236023836_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_236023836_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_236023836_1 + ".theme");
this._el.style.setProperty("--row_2_v_236023831_background-color", "var(--" + "container" + "-" +v_236023836_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row514(row_514){
row_514.obj = new Row514(row_514);


}








class Row517 { // Line_Number: 2324






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row517) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_236923978_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_237124026_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_236923978_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_236923960?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_237124026_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_237124021?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_236923960?.();
this.v_237124021?.();

}



 v_236923960(){


let v_236923969_1 = 1 + "px";
this._el.style.setProperty("--row_3_v_236923960_border-width", v_236923969_1)

this._el.style.setProperty("--row_3_v_236923960_border-style", "solid")


let ui_authify1_uniq_id_v_236923978_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_236923978_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_236923978_1 + ".theme");
this._el.style.setProperty("--row_3_v_236923960_border-color", "var(--" + "border" + "-" +v_236923978_1 + ")")

let v_236923988_1 = 10 + "px";
this._el.style.setProperty("--row_3_v_236923960_border-radius", v_236923988_1)


}
 v_237124021(){



let ui_authify1_uniq_id_v_237124026_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_237124026_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_237124026_1 + ".theme");
this._el.style.setProperty("--row_3_v_237124021_background-color", "var(--" + "page" + "-" +v_237124026_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row517(row_517){
row_517.obj = new Row517(row_517);


}














class Row522 { // Line_Number: 2332






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row522) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_236923978_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_237124026_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_236923978_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_236923960?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_237124026_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_237124021?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_236923960?.();
this.v_237124021?.();

}



 v_236923960(){


let v_236923969_2 = 1 + "px";
this._el.style.setProperty("--row_5_v_236923960_border-width", v_236923969_2)

this._el.style.setProperty("--row_5_v_236923960_border-style", "solid")


let ui_authify1_uniq_id_v_236923978_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_236923978_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_236923978_1 + ".theme");
this._el.style.setProperty("--row_5_v_236923960_border-color", "var(--" + "border" + "-" +v_236923978_1 + ")")

let v_236923988_2 = 10 + "px";
this._el.style.setProperty("--row_5_v_236923960_border-radius", v_236923988_2)


}
 v_237124021(){



let ui_authify1_uniq_id_v_237124026_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_237124026_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_237124026_1 + ".theme");
this._el.style.setProperty("--row_5_v_237124021_background-color", "var(--" + "page" + "-" +v_237124026_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row522(row_522){
row_522.obj = new Row522(row_522);


}














class Row527 { // Line_Number: 2340






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row527) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_236923978_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_237124026_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_236923978_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_236923960?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_237124026_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_237124021?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_236923960?.();
this.v_237124021?.();

}



 v_236923960(){


let v_236923969_3 = 1 + "px";
this._el.style.setProperty("--row_7_v_236923960_border-width", v_236923969_3)

this._el.style.setProperty("--row_7_v_236923960_border-style", "solid")


let ui_authify1_uniq_id_v_236923978_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_236923978_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_236923978_1 + ".theme");
this._el.style.setProperty("--row_7_v_236923960_border-color", "var(--" + "border" + "-" +v_236923978_1 + ")")

let v_236923988_3 = 10 + "px";
this._el.style.setProperty("--row_7_v_236923960_border-radius", v_236923988_3)


}
 v_237124021(){



let ui_authify1_uniq_id_v_237124026_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_237124026_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_237124026_1 + ".theme");
this._el.style.setProperty("--row_7_v_237124021_background-color", "var(--" + "page" + "-" +v_237124026_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row527(row_527){
row_527.obj = new Row527(row_527);


}









class Row530 { // Line_Number: 2343






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row530) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_236923978_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_237124026_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_236923978_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_236923960?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_237124026_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_237124021?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_236923960?.();
this.v_237124021?.();

}



 v_236923960(){


let v_236923969_4 = 1 + "px";
this._el.style.setProperty("--row_9_v_236923960_border-width", v_236923969_4)

this._el.style.setProperty("--row_9_v_236923960_border-style", "solid")


let ui_authify1_uniq_id_v_236923978_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_236923978_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_236923978_1 + ".theme");
this._el.style.setProperty("--row_9_v_236923960_border-color", "var(--" + "border" + "-" +v_236923978_1 + ")")

let v_236923988_4 = 10 + "px";
this._el.style.setProperty("--row_9_v_236923960_border-radius", v_236923988_4)


}
 v_237124021(){



let ui_authify1_uniq_id_v_237124026_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_237124026_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_237124026_1 + ".theme");
this._el.style.setProperty("--row_9_v_237124021_background-color", "var(--" + "page" + "-" +v_237124026_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row530(row_530){
row_530.obj = new Row530(row_530);


}







class Layout532 { // Line_Number: 2344






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Layout532) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);














appContext._layered_elements_.push(this);





}










_subscribe() {


let page_project_info149_uniq_id_v_240124328_1 = this._el.closest("#page_project_info149").__uniq_id;

let page_project_info149_uniq_id_v_240324347_1 = this._el.closest("#page_project_info149").__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("page_project_info149." + page_project_info149_uniq_id_v_240124328_1 + ".open_edit_project_form", (data) => {
this._renderQueue.enqueue([this.v_240224332.bind(this), this.v_240424353.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("page_project_info149." + page_project_info149_uniq_id_v_240324347_1 + ".open_edit_project_form", (data) => {
this._renderQueue.enqueue([this.v_240224332.bind(this), this.v_240424353.bind(this)]);

}));







}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}
layeredElementUpdateUI(initial = false) {
let v_240724378_1 = appContext.rootElement.querySelector(".layout.authify.horizontal_container");
let layout_reference_rect_ = v_240724378_1.getBoundingClientRect();
const unscaledLeft = layout_reference_rect_.left / appContext._zoom_factor_;this._el.style.left = `${unscaledLeft}px`;
const unscaledTop  = layout_reference_rect_.top / appContext._zoom_factor_;this._el.style.top = `${unscaledTop}px`;

this._el.style.position = 'fixed';
if(initial){
this._el.style.zIndex = (isNaN(+getComputedStyle(v_240724378_1).zIndex) ? 0 : +getComputedStyle(v_240724378_1).zIndex) + 1;
}
updateZIndex();
}
loadUI() {


this.v_240224332?.();
this.v_240424353?.();


}


v_240224332() {
const _call_back = null;

let page_project_info149_uniq_id_v_240124328_1 = this._el.closest("#page_project_info149").__uniq_id;
let v_240124328_1 = appContext.store.getState("page_project_info149." + page_project_info149_uniq_id_v_240124328_1 + ".open_edit_project_form");

if(v_240124328_1){



this._el.classList.add("condition_layout_1_v_240224332");

}
else{

this._el.classList.contains("condition_layout_1_v_240224332") ? this._el.classList.remove("condition_layout_1_v_240224332") : null;

}
}
v_240424353() {
const _call_back = null;

let page_project_info149_uniq_id_v_240324347_1 = this._el.closest("#page_project_info149").__uniq_id;
let v_240324347_1 = appContext.store.getState("page_project_info149." + page_project_info149_uniq_id_v_240324347_1 + ".open_edit_project_form");
let v_240324344_1 = !(v_240324347_1);

if(v_240324344_1){



this._el.classList.add("condition_layout_1_v_240424353");

}
else{

this._el.classList.contains("condition_layout_1_v_240424353") ? this._el.classList.remove("condition_layout_1_v_240424353") : null;

}
}



















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Layout532(layout_532){
layout_532.obj = new Layout532(layout_532);


}


class Column533 { // Line_Number: 2411






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column533) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_241424460_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_241424460_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_241424455?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_241424455?.();

}



 v_241424455(){



let ui_authify1_uniq_id_v_241424460_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_241424460_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_241424460_1 + ".theme");
this._el.style.setProperty("--column_1_v_241424455_background-color", "var(--" + "page" + "-" +v_241424460_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column533(column_533){
column_533.obj = new Column533(column_533);


}





class Row535 { // Line_Number: 2416






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row535) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_245725062_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_245725062_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_245725038?.bind(this)]);

}));








}
initUI() {
const _call_back = null;










this._subscribe();
this.loadUI();




}

loadUI() {



this.v_245725038?.();

}



 v_245725038(){


let v_245725047_1 = 1 + "px";
this._el.style.setProperty("--row_2_v_245725038_border-width", v_245725047_1)

this._el.style.setProperty("--row_2_v_245725038_border-style", "solid")


let ui_authify1_uniq_id_v_245725062_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_245725062_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_245725062_1 + ".theme");
this._el.style.setProperty("--row_2_v_245725038_border-color", "var(--" + "border" + "-" +v_245725062_1 + ")")

let v_245725053_1 = 10 + "px";
this._el.style.setProperty("--row_2_v_245725038_border-radius", v_245725053_1)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row535(row_535){
row_535.obj = new Row535(row_535);


}







class Row537 { // Line_Number: 2419






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row537) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_242124551_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_242124551_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_242124527?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_242124527?.();

}



 v_242124527(){


let v_242124536_1 = 1 + "px";
this._el.style.setProperty("--row_4_v_242124527_border-width", v_242124536_1)

this._el.style.setProperty("--row_4_v_242124527_border-style", "solid")


let ui_authify1_uniq_id_v_242124551_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_242124551_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_242124551_1 + ".theme");
this._el.style.setProperty("--row_4_v_242124527_border-color", "var(--" + "border" + "-" +v_242124551_1 + ")")

let v_242124542_1 = 10 + "px";
this._el.style.setProperty("--row_4_v_242124527_border-radius", v_242124542_1)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row537(row_537){
row_537.obj = new Row537(row_537);


}







class Row539 { // Line_Number: 2424






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row539) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_245725062_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_245725062_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_245725038?.bind(this)]);

}));








}
initUI() {
const _call_back = null;










this._subscribe();
this.loadUI();




}

loadUI() {



this.v_245725038?.();

}



 v_245725038(){


let v_245725047_2 = 1 + "px";
this._el.style.setProperty("--row_6_v_245725038_border-width", v_245725047_2)

this._el.style.setProperty("--row_6_v_245725038_border-style", "solid")


let ui_authify1_uniq_id_v_245725062_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_245725062_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_245725062_1 + ".theme");
this._el.style.setProperty("--row_6_v_245725038_border-color", "var(--" + "border" + "-" +v_245725062_1 + ")")

let v_245725053_2 = 10 + "px";
this._el.style.setProperty("--row_6_v_245725038_border-radius", v_245725053_2)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row539(row_539){
row_539.obj = new Row539(row_539);


}





class Column541 { // Line_Number: 2428






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column541) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let form_179_uniq_id_v_242824648_1 = this._el.closest("#form_179").__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("form_179." + form_179_uniq_id_v_242824648_1 + ".tick_enabled", (data) => {
this._renderQueue.enqueue([this.v_242824646?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_242824646?.();

}



 v_242824646(){


let form_179_uniq_id_v_242824648_1 = this._el.closest("#form_179").__uniq_id;
let v_242824648_1 = appContext.store.getState("form_179." + form_179_uniq_id_v_242824648_1 + ".tick_enabled");
this._el.style.setProperty("--column_1_v_242824646_display", v_242824648_1 ? "flex" : "none");
requestAnimationFrame(()=>{_updateLayerInfo_();});


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column541(column_541){
column_541.obj = new Column541(column_541);


}




class Column542 { // Line_Number: 2430






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column542) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let form_179_uniq_id_v_243024668_1 = this._el.closest("#form_179").__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("form_179." + form_179_uniq_id_v_243024668_1 + ".tick_enabled", (data) => {
this._renderQueue.enqueue([this.v_243024664?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_243024664?.();

}



 v_243024664(){


let form_179_uniq_id_v_243024668_1 = this._el.closest("#form_179").__uniq_id;
let v_243024668_1 = appContext.store.getState("form_179." + form_179_uniq_id_v_243024668_1 + ".tick_enabled");
let v_243024665_1 = !(v_243024668_1);
this._el.style.setProperty("--column_2_v_243024664_display", v_243024665_1 ? "flex" : "none");
requestAnimationFrame(()=>{_updateLayerInfo_();});


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column542(column_542){
column_542.obj = new Column542(column_542);


}








class Row544 { // Line_Number: 2434






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row544) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_243524715_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_243524715_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_243524710?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_243524710?.();

}



 v_243524710(){



let ui_authify1_uniq_id_v_243524715_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_243524715_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_243524715_1 + ".theme");
this._el.style.setProperty("--row_8_v_243524710_color", "var(--" + "font_color" + "-" +v_243524715_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row544(row_544){
row_544.obj = new Row544(row_544);


}


class Column545 { // Line_Number: 2439






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column545) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_246225170_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_246225170_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_246225165?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_246225165?.();

}



 v_246225165(){



let ui_authify1_uniq_id_v_246225170_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_246225170_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_246225170_1 + ".theme");
this._el.style.setProperty("--column_1_v_246225165_background-color", "var(--" + "button" + "-" +v_246225170_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column545(column_545){
column_545.obj = new Column545(column_545);


}






class Column547 { // Line_Number: 2441






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column547) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_246225170_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_246225170_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_246225165?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_246225165?.();

}



 v_246225165(){



let ui_authify1_uniq_id_v_246225170_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_246225170_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_246225170_1 + ".theme");
this._el.style.setProperty("--column_2_v_246225165_background-color", "var(--" + "button" + "-" +v_246225170_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column547(column_547){
column_547.obj = new Column547(column_547);


}











class Column549 { // Line_Number: 2271






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column549) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 7;



this._el.addEventListener('scroll', e => _updateLayerInfo_?.(e));

this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_227322730_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_251625910_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_251825951_1 = document.getElementById("ui_authify1").obj.__uniq_id;



this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_227322730_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_227322725?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_251625910_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_251725927.bind(this), this.v_251925970.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_251825951_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_251725927.bind(this), this.v_251925970.bind(this)]);

}));







}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}

loadUI() {


this.v_251725927?.();
this.v_251925970?.();
this.v_227322725?.();

}


v_251725927() {
const _call_back = null;

let ui_authify1_uniq_id_v_251625910_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_251625910_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_251625910_1 + ".selected_category");

let v_251625918_1 = this._el.querySelector("#page_trash193").obj?.key;
let v_251625916_1 = v_251625910_1==v_251625918_1;

if(v_251625916_1){



this._el.classList.add("condition_column_7_v_251725927");

}
else{

this._el.classList.contains("condition_column_7_v_251725927") ? this._el.classList.remove("condition_column_7_v_251725927") : null;

}
}
v_251925970() {
const _call_back = null;

let ui_authify1_uniq_id_v_251825951_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_251825951_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_251825951_1 + ".selected_category");

let v_251825959_1 = this._el.querySelector("#page_trash193").obj?.key;
let v_251825957_1 = v_251825951_1==v_251825959_1;
let v_251825948_1 = !(v_251825957_1);

if(v_251825948_1){



this._el.classList.add("condition_column_7_v_251925970");

}
else{

this._el.classList.contains("condition_column_7_v_251925970") ? this._el.classList.remove("condition_column_7_v_251925970") : null;

}
}
 v_227322725(){



let ui_authify1_uniq_id_v_227322730_6 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_227322730_6 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_227322730_6 + ".theme");
this._el.style.setProperty("--column_7_v_227322725_background-color", "var(--" + "page" + "-" +v_227322730_6 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column549(column_549){
column_549.obj = new Column549(column_549);


}


















class Row557 { // Line_Number: 2528






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row557) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;





this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_262726996_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_262927043_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_263027059_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_262726996_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_262726984?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_262927043_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_262927038?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_263027059_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_263027054?.bind(this)]);

}));








}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}

loadUI() {



this.v_262726984?.();
this.v_262927038?.();
this.v_263027054?.();

}



 v_262726984(){


let v_262727006_1 = 1 + "px";
this._el.style.setProperty("--row_1_v_262726984_border-width", v_262727006_1)

this._el.style.setProperty("--row_1_v_262726984_border-style", "solid")


let ui_authify1_uniq_id_v_262726996_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_262726996_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_262726996_1 + ".theme");
this._el.style.setProperty("--row_1_v_262726984_border-color", "var(--" + "border" + "-" +v_262726996_1 + ")")



}
 v_262927038(){



let ui_authify1_uniq_id_v_262927043_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_262927043_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_262927043_1 + ".theme");
this._el.style.setProperty("--row_1_v_262927038_background-color", "var(--" + "container" + "-" +v_262927043_1 + ")");



}
 v_263027054(){



let ui_authify1_uniq_id_v_263027059_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_263027059_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_263027059_1 + ".theme");
this._el.style.setProperty("--row_1_v_263027054_color", "var(--" + "font_color" + "-" +v_263027059_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row557(row_557){
row_557.obj = new Row557(row_557);


}

class dynamic_Row557{ // Line_Number: 2528
constructor(el){
if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
this.is_infinite_scroll = false;
this.createDynamicLayout();
}
createDynamicLayout(){
if (this.is_infinite_scroll === true) {
return;
}
const tempParent = this._el.parentElement;
const layoutTemp = tempParent.querySelector(".f_Row557");
const oldLayouts = Array.from(this._el.querySelectorAll(":scope > .row.horizontal_container"));
for (const el of oldLayouts) {
traverseAndDestroy(el);
}
oldLayouts.forEach(el => el.remove());
let dynamicWid = tempParent.querySelectorAll(":scope > .container.widget_container");

for (const [i, card] of dynamicWid.entries()) {
const layout = layoutTemp.content.firstElementChild.cloneNode(false);
layout.appendChild(card);
this._el.insertBefore(layout, layoutTemp);
card.style.display = "flex";

}

}

}
async function dynamic_f_Row557(row_557){
row_557.obj = new dynamic_Row557(row_557);
}


class Column559 { // Line_Number: 2531






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column559) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_263627151_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_263627151_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_263627146?.bind(this)]);

}));








}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}

loadUI() {



this.v_263627146?.();

}



 v_263627146(){



let ui_authify1_uniq_id_v_263627151_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_263627151_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_263627151_1 + ".theme");
this._el.style.setProperty("--column_1_v_263627146_background-color", "var(--" + "border" + "-" +v_263627151_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column559(column_559){
column_559.obj = new Column559(column_559);


}









































class Row574 { // Line_Number: 2561






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row574) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;





this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_262726996_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_262927043_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_263027059_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_262726996_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_262726984?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_262927043_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_262927038?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_263027059_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_263027054?.bind(this)]);

}));








}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}

loadUI() {



this.v_262726984?.();
this.v_262927038?.();
this.v_263027054?.();

}



 v_262726984(){


let v_262727006_2 = 1 + "px";
this._el.style.setProperty("--row_1_v_262726984_border-width", v_262727006_2)

this._el.style.setProperty("--row_1_v_262726984_border-style", "solid")


let ui_authify1_uniq_id_v_262726996_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_262726996_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_262726996_1 + ".theme");
this._el.style.setProperty("--row_1_v_262726984_border-color", "var(--" + "border" + "-" +v_262726996_1 + ")")



}
 v_262927038(){



let ui_authify1_uniq_id_v_262927043_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_262927043_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_262927043_1 + ".theme");
this._el.style.setProperty("--row_1_v_262927038_background-color", "var(--" + "container" + "-" +v_262927043_1 + ")");



}
 v_263027054(){



let ui_authify1_uniq_id_v_263027059_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_263027059_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_263027059_1 + ".theme");
this._el.style.setProperty("--row_1_v_263027054_color", "var(--" + "font_color" + "-" +v_263027059_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row574(row_574){
row_574.obj = new Row574(row_574);


}

class dynamic_Row574{ // Line_Number: 2561
constructor(el){
if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
this.is_infinite_scroll = false;
this.createDynamicLayout();
}
createDynamicLayout(){
if (this.is_infinite_scroll === true) {
return;
}
const tempParent = this._el.parentElement;
const layoutTemp = tempParent.querySelector(".f_Row574");
const oldLayouts = Array.from(this._el.querySelectorAll(":scope > .row.horizontal_container"));
for (const el of oldLayouts) {
traverseAndDestroy(el);
}
oldLayouts.forEach(el => el.remove());
let dynamicWid = tempParent.querySelectorAll(":scope > .container.widget_container");

for (const [i, card] of dynamicWid.entries()) {
const layout = layoutTemp.content.firstElementChild.cloneNode(false);
layout.appendChild(card);
this._el.insertBefore(layout, layoutTemp);
card.style.display = "flex";

}

}

}
async function dynamic_f_Row574(row_574){
row_574.obj = new dynamic_Row574(row_574);
}


class Column576 { // Line_Number: 2564






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column576) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_263627151_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_263627151_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_263627146?.bind(this)]);

}));








}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}

loadUI() {



this.v_263627146?.();

}



 v_263627146(){



let ui_authify1_uniq_id_v_263627151_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_263627151_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_263627151_1 + ".theme");
this._el.style.setProperty("--column_1_v_263627146_background-color", "var(--" + "border" + "-" +v_263627151_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column576(column_576){
column_576.obj = new Column576(column_576);


}









































class Column590 { // Line_Number: 2271






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column590) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 8;





this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_227322730_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_129712248_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_129912289_1 = document.getElementById("ui_authify1").obj.__uniq_id;



this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_227322730_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_227322725?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_129712248_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_129812265.bind(this), this.v_130012308.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_129912289_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_129812265.bind(this), this.v_130012308.bind(this)]);

}));







}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {


this.v_129812265?.();
this.v_130012308?.();
this.v_227322725?.();

}


v_129812265() {
const _call_back = null;

let ui_authify1_uniq_id_v_129712248_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_129712248_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_129712248_1 + ".selected_category");

let v_129712256_1 = this._el.querySelector("#page_client_overview224").obj?.key;
let v_129712254_1 = v_129712248_1==v_129712256_1;

if(v_129712254_1){



this._el.classList.add("condition_column_8_v_129812265");

}
else{

this._el.classList.contains("condition_column_8_v_129812265") ? this._el.classList.remove("condition_column_8_v_129812265") : null;

}
}
v_130012308() {
const _call_back = null;

let ui_authify1_uniq_id_v_129912289_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_129912289_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_129912289_1 + ".selected_category");

let v_129912297_1 = this._el.querySelector("#page_client_overview224").obj?.key;
let v_129912295_1 = v_129912289_1==v_129912297_1;
let v_129912286_1 = !(v_129912295_1);

if(v_129912286_1){



this._el.classList.add("condition_column_8_v_130012308");

}
else{

this._el.classList.contains("condition_column_8_v_130012308") ? this._el.classList.remove("condition_column_8_v_130012308") : null;

}
}
 v_227322725(){



let ui_authify1_uniq_id_v_227322730_7 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_227322730_7 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_227322730_7 + ".theme");
this._el.style.setProperty("--column_8_v_227322725_background-color", "var(--" + "page" + "-" +v_227322730_7 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column590(column_590){
column_590.obj = new Column590(column_590);


}


class Row591 { // Line_Number: 1303






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row591) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_130512359_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_130512359_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_130512354?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_130512354?.();

}



 v_130512354(){



let ui_authify1_uniq_id_v_130512359_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_130512359_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_130512359_1 + ".theme");
this._el.style.setProperty("--row_1_v_130512354_background-color", "var(--" + "container" + "-" +v_130512359_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row591(row_591){
row_591.obj = new Row591(row_591);


}



class Row593 { // Line_Number: 1313






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row593) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;







appContext.register(this._el, this);




















}































destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row593(row_593){
row_593.obj = new Row593(row_593);


}

class dynamic_Row593{ // Line_Number: 1313
constructor(el){
if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
this.is_infinite_scroll = false;
this.createDynamicLayout();
}
createDynamicLayout(){
if (this.is_infinite_scroll === true) {
return;
}
const tempParent = this._el.parentElement;
const layoutTemp = tempParent.querySelector(".f_Row593");
const oldLayouts = Array.from(this._el.querySelectorAll(":scope > .row.vertical_container"));
for (const el of oldLayouts) {
traverseAndDestroy(el);
}
oldLayouts.forEach(el => el.remove());
let dynamicWid = tempParent.querySelectorAll(":scope > .container.widget_container");

for (const [i, card] of dynamicWid.entries()) {
const layout = layoutTemp.content.firstElementChild.cloneNode(false);
layout.appendChild(card);
this._el.insertBefore(layout, layoutTemp);
card.style.display = "flex";

}

}

}
async function dynamic_f_Row593(row_593){
row_593.obj = new dynamic_Row593(row_593);
}

class Row594 { // Line_Number: 1314






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row594) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_131412469_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_131412469_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_131412451?.bind(this)]);

}));








}
initUI() {
const _call_back = null;










this._subscribe();
this.loadUI();




}

loadUI() {



this.v_131412451?.();

}



 v_131412451(){



this._el.style.setProperty("--row_1_v_131412451_font-weight", 600)

let v_131412456_1 = 32 + "px";
this._el.style.setProperty("--row_1_v_131412451_font-size", v_131412456_1)



let ui_authify1_uniq_id_v_131412469_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_131412469_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_131412469_1 + ".theme");
this._el.style.setProperty("--row_1_v_131412451_color", "var(--" + "font_color" + "-" +v_131412469_1 + ")")




}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row594(row_594){
row_594.obj = new Row594(row_594);


}










class Column597 { // Line_Number: 1326






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column597) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_155814856_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_156114906_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_155814856_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_155814838?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_156114906_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_156114901?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_155814838?.();
this.v_156114901?.();

}



 v_155814838(){


let v_155814847_1 = 1 + "px";
this._el.style.setProperty("--column_1_v_155814838_border-width", v_155814847_1)

this._el.style.setProperty("--column_1_v_155814838_border-style", "solid")


let ui_authify1_uniq_id_v_155814856_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_155814856_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_155814856_1 + ".theme");
this._el.style.setProperty("--column_1_v_155814838_border-color", "var(--" + "border" + "-" +v_155814856_1 + ")")

let v_155814866_1 = 12 + "px";
this._el.style.setProperty("--column_1_v_155814838_border-radius", v_155814866_1)


}
 v_156114901(){



let ui_authify1_uniq_id_v_156114906_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_156114906_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_156114906_1 + ".theme");
this._el.style.setProperty("--column_1_v_156114901_background-color", "var(--" + "button" + "-" +v_156114906_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column597(column_597){
column_597.obj = new Column597(column_597);


}






class Column599 { // Line_Number: 1328






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column599) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_155814856_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_156114906_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_155814856_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_155814838?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_156114906_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_156114901?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_155814838?.();
this.v_156114901?.();

}



 v_155814838(){


let v_155814847_2 = 1 + "px";
this._el.style.setProperty("--column_2_v_155814838_border-width", v_155814847_2)

this._el.style.setProperty("--column_2_v_155814838_border-style", "solid")


let ui_authify1_uniq_id_v_155814856_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_155814856_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_155814856_1 + ".theme");
this._el.style.setProperty("--column_2_v_155814838_border-color", "var(--" + "border" + "-" +v_155814856_1 + ")")

let v_155814866_2 = 12 + "px";
this._el.style.setProperty("--column_2_v_155814838_border-radius", v_155814866_2)


}
 v_156114901(){



let ui_authify1_uniq_id_v_156114906_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_156114906_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_156114906_1 + ".theme");
this._el.style.setProperty("--column_2_v_156114901_background-color", "var(--" + "button" + "-" +v_156114906_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column599(column_599){
column_599.obj = new Column599(column_599);


}






class Column601 { // Line_Number: 1330






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column601) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_155814856_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_156114906_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_155814856_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_155814838?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_156114906_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_156114901?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_155814838?.();
this.v_156114901?.();

}



 v_155814838(){


let v_155814847_3 = 1 + "px";
this._el.style.setProperty("--column_3_v_155814838_border-width", v_155814847_3)

this._el.style.setProperty("--column_3_v_155814838_border-style", "solid")


let ui_authify1_uniq_id_v_155814856_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_155814856_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_155814856_1 + ".theme");
this._el.style.setProperty("--column_3_v_155814838_border-color", "var(--" + "border" + "-" +v_155814856_1 + ")")

let v_155814866_3 = 12 + "px";
this._el.style.setProperty("--column_3_v_155814838_border-radius", v_155814866_3)


}
 v_156114901(){



let ui_authify1_uniq_id_v_156114906_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_156114906_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_156114906_1 + ".theme");
this._el.style.setProperty("--column_3_v_156114901_background-color", "var(--" + "button" + "-" +v_156114906_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column601(column_601){
column_601.obj = new Column601(column_601);


}









class Layout604 { // Line_Number: 1337






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Layout604) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;






this._el.addEventListener('scroll', e => _updateLayerInfo_?.(e));



appContext.register(this._el, this);




















}































destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Layout604(layout_604){
layout_604.obj = new Layout604(layout_604);


}


class Row605 { // Line_Number: 1343






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row605) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;







appContext.register(this._el, this);




















}































destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row605(row_605){
row_605.obj = new Row605(row_605);


}

class dynamic_Row605{ // Line_Number: 1343
constructor(el){
if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
this.is_infinite_scroll = false;
this.createDynamicLayout();
}
createDynamicLayout(){
if (this.is_infinite_scroll === true) {
return;
}
const tempParent = this._el.parentElement;
const layoutTemp = tempParent.querySelector(".f_Row605");
const oldLayouts = Array.from(this._el.querySelectorAll(":scope > .row.horizontal_container"));
for (const el of oldLayouts) {
traverseAndDestroy(el);
}
oldLayouts.forEach(el => el.remove());
let dynamicWid = tempParent.querySelectorAll(":scope > .container.widget_container");

for (const [i, card] of dynamicWid.entries()) {
const layout = layoutTemp.content.firstElementChild.cloneNode(false);
layout.appendChild(card);
this._el.insertBefore(layout, layoutTemp);
card.style.display = "flex";

}

}

}
async function dynamic_f_Row605(row_605){
row_605.obj = new dynamic_Row605(row_605);
}

class Layout606 { // Line_Number: 1346






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Layout606) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_135112820_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_135112820_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_135112815?.bind(this)]);

}));








}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}

loadUI() {



this.v_135112815?.();

}



 v_135112815(){



let ui_authify1_uniq_id_v_135112820_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_135112820_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_135112820_1 + ".theme");
this._el.style.setProperty("--layout_1_v_135112815_background-color", "var(--" + "container" + "-" +v_135112820_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Layout606(layout_606){
layout_606.obj = new Layout606(layout_606);


}








class Row610 { // Line_Number: 1361





#hovered;
constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row610) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




this._onHover = this._onHover.bind(this);
this._el.addEventListener('mouseenter', this._onHover);
this._onHoverExit = this._onHoverExit.bind(this);
this._el.addEventListener('mouseleave', this._onHoverExit);














}










_subscribe() {

let ui_authify1_uniq_id_v_136312946_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_136512971_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_136612987_1 = document.getElementById("ui_authify1").obj.__uniq_id;


let ui_authify1_uniq_id_v_136913022_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_137013036_1 = document.getElementById("ui_authify1").obj.__uniq_id;


this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_136312946_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_136312928?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_136512971_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_136512966?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_136612987_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_136612979?.bind(this)]);

}));

this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_136913022_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_136913012.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_137013036_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_136913012.bind(this)]);

}));


this._unsubscribeFns.push(
this._store.subscribe("row_610." + this.__uniq_id + ".hovered", (data) => {
this.#hovered = data;
this._renderQueue.enqueue([this.v_136913012.bind(this)]);

}));



}
initUI() {
const _call_back = null;




this.#hovered = false;
this._store.registerSchema("row_610." + this.__uniq_id + ".hovered", this.#hovered);
const row_610_hovered_url_value = getValueFromUrl("row_610." + this.__uniq_id + ".hovered");
if(this._store.getState("row_610." + this.__uniq_id + ".hovered") === undefined){
const effective_value = row_610_hovered_url_value !== undefined ? row_610_hovered_url_value : this.#hovered;
this._store.setState("row_610." + this.__uniq_id + ".hovered", effective_value);
}








this._subscribe();
this.loadUI();




}

loadUI() {


this.v_136913012?.();
this.v_136312928?.();
this.v_136512966?.();
this.v_136612979?.();

}


v_136913012() {
const _call_back = null;


if(this.#hovered){






let ui_authify1_uniq_id_v_136913022_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_136913022_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_136913022_1 + ".theme");
this._el.style.setProperty("--row_2_v_136913017_border-color", "var(--" + "button" + "-" +v_136913022_1 + ")");

// om_conditional_expansion Yet To Handled






let ui_authify1_uniq_id_v_137013036_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_137013036_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_137013036_1 + ".theme");
this._el.style.setProperty("--row_2_v_137013031_background-color", "var(--" + "container" + "-" +v_137013036_1 + ")");

// om_conditional_expansion Yet To Handled


this._el.classList.add("condition_row_2_v_136913012");

}
else{

this._el.classList.contains("condition_row_2_v_136913012") ? this._el.classList.remove("condition_row_2_v_136913012") : null;

}
}
 v_136312928(){


let v_136312937_1 = 1 + "px";
this._el.style.setProperty("--row_2_v_136312928_border-width", v_136312937_1)

this._el.style.setProperty("--row_2_v_136312928_border-style", "solid")


let ui_authify1_uniq_id_v_136312946_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_136312946_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_136312946_1 + ".theme");
this._el.style.setProperty("--row_2_v_136312928_border-color", "var(--" + "page" + "-" +v_136312946_1 + ")")

let v_136312956_1 = 10 + "px";
this._el.style.setProperty("--row_2_v_136312928_border-radius", v_136312956_1)


}
 v_136512966(){



let ui_authify1_uniq_id_v_136512971_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_136512971_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_136512971_1 + ".theme");
this._el.style.setProperty("--row_2_v_136512966_background-color", "var(--" + "page" + "-" +v_136512971_1 + ")");



}
 v_136612979(){




let v_136612998_1 = 16 + "px";
this._el.style.setProperty("--row_2_v_136612979_font-size", v_136612998_1)



let ui_authify1_uniq_id_v_136612987_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_136612987_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_136612987_1 + ".theme");
this._el.style.setProperty("--row_2_v_136612979_color", "var(--" + "font_color" + "-" +v_136612987_1 + ")")




}





_onHover(){
const _call_back = null;
this._store.setState("row_610." + this.__uniq_id + ".hovered", true);


}
_onHoverExit(){
const _call_back = null;
this._store.setState("row_610." + this.__uniq_id + ".hovered", false);

}











destroy() {



this._el.removeEventListener('mouseenter', this._onHover);

this._el.removeEventListener('mouseleave', this._onHoverExit);










this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row610(row_610){
row_610.obj = new Row610(row_610);


}


class Column611 { // Line_Number: 1372






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column611) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_137313080_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_137313080_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_137313062?.bind(this)]);

}));








}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {



this.v_137313062?.();

}



 v_137313062(){


let v_137313071_1 = 2 + "px";
this._el.style.setProperty("--column_1_v_137313062_border-right-width", v_137313071_1)

this._el.style.setProperty("--column_1_v_137313062_border-right-style", "solid")


let ui_authify1_uniq_id_v_137313080_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_137313080_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_137313080_1 + ".theme");
this._el.style.setProperty("--column_1_v_137313062_border-right-color", "var(--" + "border" + "-" +v_137313080_1 + ")")


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column611(column_611){
column_611.obj = new Column611(column_611);


}














class Column616 { // Line_Number: 1385






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column616) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);





















this.cb_v_138913216 = this.v_138913216?.bind(this);
this.cb_v_139213247 = this.v_139213247?.bind(this);

}











initUI() {
const _call_back = null;













this.loadUI();




}

loadUI() {


this.v_138913216?.();
this.v_139213247?.();


}


v_138913216() {
const _call_back = null;

let v_138913219_1 = this._el.closest("#container_all_projects245").obj.key;

let v_138913222_1 = v_138913219_1?.is_valid;




v_138913219_1?.is_validCB(this.cb_v_138913216);
if(v_138913222_1){





}
else{



}
}
v_139213247() {
const _call_back = null;

let v_139113238_1 = this._el.closest("#container_all_projects245").obj.key;

let v_139113241_1 = v_139113238_1?.is_valid;




let v_139113235_1 = !(v_139113241_1);
v_139113238_1?.is_validCB(this.cb_v_139213247);
if(v_139113235_1){



this._el.classList.add("condition_column_1_v_139213247");

}
else{

this._el.classList.contains("condition_column_1_v_139213247") ? this._el.classList.remove("condition_column_1_v_139213247") : null;

}
}



















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column616(column_616){
column_616.obj = new Column616(column_616);


}




class Column617 { // Line_Number: 1394






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column617) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_139513316_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_139613342_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_139513316_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_139513311?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_139613342_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_139613324?.bind(this)]);

}));








}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {



this.v_139513311?.();
this.v_139613324?.();

}



 v_139513311(){



let ui_authify1_uniq_id_v_139513316_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_139513316_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_139513316_1 + ".theme");
this._el.style.setProperty("--column_2_v_139513311_background-color", "var(--" + "page" + "-" +v_139513316_1 + ")");



}
 v_139613324(){


let v_139613333_1 = 2 + "px";
this._el.style.setProperty("--column_2_v_139613324_border-width", v_139613333_1)

this._el.style.setProperty("--column_2_v_139613324_border-style", "solid")


let ui_authify1_uniq_id_v_139613342_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_139613342_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_139613342_1 + ".theme");
this._el.style.setProperty("--column_2_v_139613324_border-color", "var(--" + "page" + "-" +v_139613342_1 + ")")

let v_139613352_1 = 10 + "px";
this._el.style.setProperty("--column_2_v_139613324_border-radius", v_139613352_1)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column617(column_617){
column_617.obj = new Column617(column_617);


}
















class Layout621 { // Line_Number: 1426






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Layout621) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);














appContext._layered_elements_.push(this);





}










_subscribe() {


let ui_authify1_uniq_id_v_146813817_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_147013836_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_146813817_1 + ".open_add_project_form", (data) => {
this._renderQueue.enqueue([this.v_146913821.bind(this), this.v_147113842.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_147013836_1 + ".open_add_project_form", (data) => {
this._renderQueue.enqueue([this.v_146913821.bind(this), this.v_147113842.bind(this)]);

}));







}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}
layeredElementUpdateUI(initial = false) {
let v_147413867_1 = appContext.rootElement.querySelector(".layout.authify.horizontal_container");
let layout_reference_rect_ = v_147413867_1.getBoundingClientRect();
const unscaledLeft = layout_reference_rect_.left / appContext._zoom_factor_;this._el.style.left = `${unscaledLeft}px`;
const unscaledTop  = layout_reference_rect_.top / appContext._zoom_factor_;this._el.style.top = `${unscaledTop}px`;

this._el.style.position = 'fixed';
if(initial){
this._el.style.zIndex = (isNaN(+getComputedStyle(v_147413867_1).zIndex) ? 0 : +getComputedStyle(v_147413867_1).zIndex) + 1;
}
updateZIndex();
}
loadUI() {


this.v_146913821?.();
this.v_147113842?.();


}


v_146913821() {
const _call_back = null;

let ui_authify1_uniq_id_v_146813817_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_146813817_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_146813817_1 + ".open_add_project_form");

if(v_146813817_1){



this._el.classList.add("condition_layout_1_v_146913821");

}
else{

this._el.classList.contains("condition_layout_1_v_146913821") ? this._el.classList.remove("condition_layout_1_v_146913821") : null;

}
}
v_147113842() {
const _call_back = null;

let ui_authify1_uniq_id_v_147013836_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_147013836_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_147013836_1 + ".open_add_project_form");
let v_147013833_1 = !(v_147013836_1);

if(v_147013833_1){



this._el.classList.add("condition_layout_1_v_147113842");

}
else{

this._el.classList.contains("condition_layout_1_v_147113842") ? this._el.classList.remove("condition_layout_1_v_147113842") : null;

}
}



















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Layout621(layout_621){
layout_621.obj = new Layout621(layout_621);


}


class Column622 { // Line_Number: 1478






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column622) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_148113949_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_148113949_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_148113944?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_148113944?.();

}



 v_148113944(){



let ui_authify1_uniq_id_v_148113949_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_148113949_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_148113949_1 + ".theme");
this._el.style.setProperty("--column_1_v_148113944_background-color", "var(--" + "page" + "-" +v_148113949_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column622(column_622){
column_622.obj = new Column622(column_622);


}





class Row624 { // Line_Number: 1483






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row624) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_154614625_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_154614625_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_154614601?.bind(this)]);

}));








}
initUI() {
const _call_back = null;










this._subscribe();
this.loadUI();




}

loadUI() {



this.v_154614601?.();

}



 v_154614601(){


let v_154614610_1 = 1 + "px";
this._el.style.setProperty("--row_2_v_154614601_border-width", v_154614610_1)

this._el.style.setProperty("--row_2_v_154614601_border-style", "solid")


let ui_authify1_uniq_id_v_154614625_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_154614625_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_154614625_1 + ".theme");
this._el.style.setProperty("--row_2_v_154614601_border-color", "var(--" + "border" + "-" +v_154614625_1 + ")")

let v_154614616_1 = 10 + "px";
this._el.style.setProperty("--row_2_v_154614601_border-radius", v_154614616_1)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row624(row_624){
row_624.obj = new Row624(row_624);


}







class Row626 { // Line_Number: 1486






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row626) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_148814040_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_148814040_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_148814016?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_148814016?.();

}



 v_148814016(){


let v_148814025_1 = 1 + "px";
this._el.style.setProperty("--row_4_v_148814016_border-width", v_148814025_1)

this._el.style.setProperty("--row_4_v_148814016_border-style", "solid")


let ui_authify1_uniq_id_v_148814040_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_148814040_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_148814040_1 + ".theme");
this._el.style.setProperty("--row_4_v_148814016_border-color", "var(--" + "border" + "-" +v_148814040_1 + ")")

let v_148814031_1 = 10 + "px";
this._el.style.setProperty("--row_4_v_148814016_border-radius", v_148814031_1)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row626(row_626){
row_626.obj = new Row626(row_626);


}







class Row628 { // Line_Number: 1491






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row628) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_154614625_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_154614625_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_154614601?.bind(this)]);

}));








}
initUI() {
const _call_back = null;










this._subscribe();
this.loadUI();




}

loadUI() {



this.v_154614601?.();

}



 v_154614601(){


let v_154614610_2 = 1 + "px";
this._el.style.setProperty("--row_6_v_154614601_border-width", v_154614610_2)

this._el.style.setProperty("--row_6_v_154614601_border-style", "solid")


let ui_authify1_uniq_id_v_154614625_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_154614625_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_154614625_1 + ".theme");
this._el.style.setProperty("--row_6_v_154614601_border-color", "var(--" + "border" + "-" +v_154614625_1 + ")")

let v_154614616_2 = 10 + "px";
this._el.style.setProperty("--row_6_v_154614601_border-radius", v_154614616_2)


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row628(row_628){
row_628.obj = new Row628(row_628);


}





class Column630 { // Line_Number: 1497






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column630) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let form_add_project253_uniq_id_v_149714137_1 = this._el.closest("#form_add_project253").__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("form_add_project253." + form_add_project253_uniq_id_v_149714137_1 + ".tick_enabled", (data) => {
this._renderQueue.enqueue([this.v_149714135?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_149714135?.();

}



 v_149714135(){


let form_add_project253_uniq_id_v_149714137_1 = this._el.closest("#form_add_project253").__uniq_id;
let v_149714137_1 = appContext.store.getState("form_add_project253." + form_add_project253_uniq_id_v_149714137_1 + ".tick_enabled");
this._el.style.setProperty("--column_1_v_149714135_display", v_149714137_1 ? "flex" : "none");
requestAnimationFrame(()=>{_updateLayerInfo_();});


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column630(column_630){
column_630.obj = new Column630(column_630);


}




class Column631 { // Line_Number: 1499






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column631) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let form_add_project253_uniq_id_v_149914157_1 = this._el.closest("#form_add_project253").__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("form_add_project253." + form_add_project253_uniq_id_v_149914157_1 + ".tick_enabled", (data) => {
this._renderQueue.enqueue([this.v_149914153?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_149914153?.();

}



 v_149914153(){


let form_add_project253_uniq_id_v_149914157_1 = this._el.closest("#form_add_project253").__uniq_id;
let v_149914157_1 = appContext.store.getState("form_add_project253." + form_add_project253_uniq_id_v_149914157_1 + ".tick_enabled");
let v_149914154_1 = !(v_149914157_1);
this._el.style.setProperty("--column_2_v_149914153_display", v_149914154_1 ? "flex" : "none");
requestAnimationFrame(()=>{_updateLayerInfo_();});


}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column631(column_631){
column_631.obj = new Column631(column_631);


}








class Row633 { // Line_Number: 1503






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row633) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_150414204_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_150414204_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_150414199?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_150414199?.();

}



 v_150414199(){



let ui_authify1_uniq_id_v_150414204_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_150414204_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_150414204_1 + ".theme");
this._el.style.setProperty("--row_8_v_150414199_color", "var(--" + "font_color" + "-" +v_150414204_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row633(row_633){
row_633.obj = new Row633(row_633);


}


class Column634 { // Line_Number: 1508






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column634) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_155114724_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_155114724_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_155114719?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_155114719?.();

}



 v_155114719(){



let ui_authify1_uniq_id_v_155114724_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_155114724_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_155114724_1 + ".theme");
this._el.style.setProperty("--column_1_v_155114719_background-color", "var(--" + "button" + "-" +v_155114724_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column634(column_634){
column_634.obj = new Column634(column_634);


}






class Column636 { // Line_Number: 1510






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column636) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_155114724_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_155114724_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_155114719?.bind(this)]);

}));








}
initUI() {
const _call_back = null;











this._subscribe();
this.loadUI();




}

loadUI() {



this.v_155114719?.();

}



 v_155114719(){



let ui_authify1_uniq_id_v_155114724_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_155114724_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_155114724_1 + ".theme");
this._el.style.setProperty("--column_2_v_155114719_background-color", "var(--" + "button" + "-" +v_155114724_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column636(column_636){
column_636.obj = new Column636(column_636);


}











class Layout639 { // Line_Number: 1429






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Layout639) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);














appContext._layered_elements_.push(this);





}










_subscribe() {


let page_client_overview224_uniq_id_v_142913452_1 = this._el.closest("#page_client_overview224").__uniq_id;

let page_client_overview224_uniq_id_v_143113471_1 = this._el.closest("#page_client_overview224").__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("page_client_overview224." + page_client_overview224_uniq_id_v_142913452_1 + ".is_alert_open", (data) => {
this._renderQueue.enqueue([this.v_143013456.bind(this), this.v_143213477.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("page_client_overview224." + page_client_overview224_uniq_id_v_143113471_1 + ".is_alert_open", (data) => {
this._renderQueue.enqueue([this.v_143013456.bind(this), this.v_143213477.bind(this)]);

}));







}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}
layeredElementUpdateUI(initial = false) {
let v_143513502_1 = appContext.rootElement.querySelector(".layout.authify.horizontal_container");
let layout_reference_rect_ = v_143513502_1.getBoundingClientRect();
const unscaledLeft = layout_reference_rect_.left / appContext._zoom_factor_;this._el.style.left = `${unscaledLeft}px`;
const unscaledTop  = layout_reference_rect_.top / appContext._zoom_factor_;this._el.style.top = `${unscaledTop}px`;

this._el.style.position = 'fixed';
if(initial){
this._el.style.zIndex = (isNaN(+getComputedStyle(v_143513502_1).zIndex) ? 0 : +getComputedStyle(v_143513502_1).zIndex) + 1;
}
updateZIndex();
}
loadUI() {


this.v_143013456?.();
this.v_143213477?.();


}


v_143013456() {
const _call_back = null;

let page_client_overview224_uniq_id_v_142913452_1 = this._el.closest("#page_client_overview224").__uniq_id;
let v_142913452_1 = appContext.store.getState("page_client_overview224." + page_client_overview224_uniq_id_v_142913452_1 + ".is_alert_open");

if(v_142913452_1){



this._el.classList.add("condition_layout_1_v_143013456");

}
else{

this._el.classList.contains("condition_layout_1_v_143013456") ? this._el.classList.remove("condition_layout_1_v_143013456") : null;

}
}
v_143213477() {
const _call_back = null;

let page_client_overview224_uniq_id_v_143113471_1 = this._el.closest("#page_client_overview224").__uniq_id;
let v_143113471_1 = appContext.store.getState("page_client_overview224." + page_client_overview224_uniq_id_v_143113471_1 + ".is_alert_open");
let v_143113468_1 = !(v_143113471_1);

if(v_143113468_1){



this._el.classList.add("condition_layout_1_v_143213477");

}
else{

this._el.classList.contains("condition_layout_1_v_143213477") ? this._el.classList.remove("condition_layout_1_v_143213477") : null;

}
}



















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Layout639(layout_639){
layout_639.obj = new Layout639(layout_639);


}


class Row640 { // Line_Number: 1440






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Row640) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_144413589_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_144513605_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_144413589_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_144413584?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_144513605_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_144513597?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_144413584?.();
this.v_144513597?.();

}



 v_144413584(){



let ui_authify1_uniq_id_v_144413589_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_144413589_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_144413589_1 + ".theme");
this._el.style.setProperty("--row_1_v_144413584_background-color", "var(--" + "container" + "-" +v_144413589_1 + ")");



}
 v_144513597(){







let ui_authify1_uniq_id_v_144513605_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_144513605_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_144513605_1 + ".theme");
this._el.style.setProperty("--row_1_v_144513597_color", "var(--" + "font_color" + "-" +v_144513605_1 + ")")




}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Row640(row_640){
row_640.obj = new Row640(row_640);


}












class Column645 { // Line_Number: 1455






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column645) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_156815017_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_156815017_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_156815012?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_156815012?.();

}



 v_156815012(){



let ui_authify1_uniq_id_v_156815017_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_156815017_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_156815017_1 + ".theme");
this._el.style.setProperty("--column_1_v_156815012_background-color", "var(--" + "button" + "-" +v_156815017_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column645(column_645){
column_645.obj = new Column645(column_645);


}






class Column647 { // Line_Number: 1457






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column647) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_156815017_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_156815017_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_156815012?.bind(this)]);

}));








}
initUI() {
const _call_back = null;














this._subscribe();
this.loadUI();




}

loadUI() {



this.v_156815012?.();

}



 v_156815012(){



let ui_authify1_uniq_id_v_156815017_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_156815017_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_156815017_1 + ".theme");
this._el.style.setProperty("--column_2_v_156815012_background-color", "var(--" + "button" + "-" +v_156815017_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column647(column_647){
column_647.obj = new Column647(column_647);


}











class Layout650 { // Line_Number: 1461






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Layout650) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);














appContext._layered_elements_.push(this);





}










_subscribe() {


let page_client_overview224_uniq_id_v_157615126_1 = this._el.closest("#page_client_overview224").__uniq_id;

let page_client_overview224_uniq_id_v_157815145_1 = this._el.closest("#page_client_overview224").__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("page_client_overview224." + page_client_overview224_uniq_id_v_157615126_1 + ".open_delete_client_form", (data) => {
this._renderQueue.enqueue([this.v_157715130.bind(this), this.v_157915151.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("page_client_overview224." + page_client_overview224_uniq_id_v_157815145_1 + ".open_delete_client_form", (data) => {
this._renderQueue.enqueue([this.v_157715130.bind(this), this.v_157915151.bind(this)]);

}));







}
initUI() {
const _call_back = null;













this._subscribe();
this.loadUI();




}
layeredElementUpdateUI(initial = false) {
let v_158215176_1 = appContext.rootElement.querySelector(".layout.authify.horizontal_container");
let layout_reference_rect_ = v_158215176_1.getBoundingClientRect();
const unscaledLeft = layout_reference_rect_.left / appContext._zoom_factor_;this._el.style.left = `${unscaledLeft}px`;
const unscaledTop  = layout_reference_rect_.top / appContext._zoom_factor_;this._el.style.top = `${unscaledTop}px`;

this._el.style.position = 'fixed';
if(initial){
this._el.style.zIndex = (isNaN(+getComputedStyle(v_158215176_1).zIndex) ? 0 : +getComputedStyle(v_158215176_1).zIndex) + 1;
}
updateZIndex();
}
loadUI() {


this.v_157715130?.();
this.v_157915151?.();


}


v_157715130() {
const _call_back = null;

let page_client_overview224_uniq_id_v_157615126_1 = this._el.closest("#page_client_overview224").__uniq_id;
let v_157615126_1 = appContext.store.getState("page_client_overview224." + page_client_overview224_uniq_id_v_157615126_1 + ".open_delete_client_form");

if(v_157615126_1){



this._el.classList.add("condition_layout_1_v_157715130");

}
else{

this._el.classList.contains("condition_layout_1_v_157715130") ? this._el.classList.remove("condition_layout_1_v_157715130") : null;

}
}
v_157915151() {
const _call_back = null;

let page_client_overview224_uniq_id_v_157815145_1 = this._el.closest("#page_client_overview224").__uniq_id;
let v_157815145_1 = appContext.store.getState("page_client_overview224." + page_client_overview224_uniq_id_v_157815145_1 + ".open_delete_client_form");
let v_157815142_1 = !(v_157815145_1);

if(v_157815142_1){



this._el.classList.add("condition_layout_1_v_157915151");

}
else{

this._el.classList.contains("condition_layout_1_v_157915151") ? this._el.classList.remove("condition_layout_1_v_157915151") : null;

}
}



















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Layout650(layout_650){
layout_650.obj = new Layout650(layout_650);


}


class Column651 { // Line_Number: 1587






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column651) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_158915248_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_158915248_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_158915243?.bind(this)]);

}));








}
initUI() {
const _call_back = null;












this._subscribe();
this.loadUI();




}

loadUI() {



this.v_158915243?.();

}



 v_158915243(){



let ui_authify1_uniq_id_v_158915248_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_158915248_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_158915248_1 + ".theme");
this._el.style.setProperty("--column_1_v_158915243_background-color", "var(--" + "page" + "-" +v_158915248_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column651(column_651){
column_651.obj = new Column651(column_651);


}






class Column654 { // Line_Number: 1598






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column654) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_160515435_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_160515435_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_160515430?.bind(this)]);

}));








}
initUI() {
const _call_back = null;














this._subscribe();
this.loadUI();




}

loadUI() {



this.v_160515430?.();

}



 v_160515430(){



let ui_authify1_uniq_id_v_160515435_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_160515435_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_160515435_1 + ".theme");
this._el.style.setProperty("--column_1_v_160515430_background-color", "var(--" + "button" + "-" +v_160515435_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column654(column_654){
column_654.obj = new Column654(column_654);


}






class Column656 { // Line_Number: 1601






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Column656) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);




















}










_subscribe() {

let ui_authify1_uniq_id_v_160515435_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_160515435_1 + ".theme", (data) => {
this._renderQueue.enqueue([this.v_160515430?.bind(this)]);

}));








}
initUI() {
const _call_back = null;














this._subscribe();
this.loadUI();




}

loadUI() {



this.v_160515430?.();

}



 v_160515430(){



let ui_authify1_uniq_id_v_160515435_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_160515435_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_160515435_1 + ".theme");
this._el.style.setProperty("--column_2_v_160515430_background-color", "var(--" + "button" + "-" +v_160515435_1 + ")");



}


















destroy() {














this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Column656(column_656){
column_656.obj = new Column656(column_656);


}
















