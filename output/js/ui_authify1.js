
class UiAuthify1 { // Line_Number: 2
#key;
#selected_category;
#current_client_index;
#current_client_id;
#current_project_scope;
#current_project_index;
#open_add_client_form;
#open_add_project_form;
#open_edit_client_form;
#theme;
#no_project;
#valid_tokens;
#expired_tokens;
#total_items;
#valid_percentage;
#expired_percentage;




constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof UiAuthify1) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);

















this.#selected_category = "clients";
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".selected_category", this.#selected_category);
const get_selected_category_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".selected_category");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".selected_category") === undefined){
const effective_value = get_selected_category_from_url !== undefined ? get_selected_category_from_url : this.#selected_category;
this._store.setState("ui_authify1." + this.__uniq_id + ".selected_category", effective_value);
}

this.#current_client_index = 47;
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".current_client_index", this.#current_client_index);
const get_current_client_index_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".current_client_index");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".current_client_index") === undefined){
const effective_value = get_current_client_index_from_url !== undefined ? get_current_client_index_from_url : this.#current_client_index;
this._store.setState("ui_authify1." + this.__uniq_id + ".current_client_index", effective_value);
}

this.#current_client_id = "";
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".current_client_id", this.#current_client_id);
const get_current_client_id_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".current_client_id");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".current_client_id") === undefined){
const effective_value = get_current_client_id_from_url !== undefined ? get_current_client_id_from_url : this.#current_client_id;
this._store.setState("ui_authify1." + this.__uniq_id + ".current_client_id", effective_value);
}

this.#current_project_scope = "";
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".current_project_scope", this.#current_project_scope);
const get_current_project_scope_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".current_project_scope");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".current_project_scope") === undefined){
const effective_value = get_current_project_scope_from_url !== undefined ? get_current_project_scope_from_url : this.#current_project_scope;
this._store.setState("ui_authify1." + this.__uniq_id + ".current_project_scope", effective_value);
}

this.#current_project_index = 282;
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".current_project_index", this.#current_project_index);
const get_current_project_index_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".current_project_index");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".current_project_index") === undefined){
const effective_value = get_current_project_index_from_url !== undefined ? get_current_project_index_from_url : this.#current_project_index;
this._store.setState("ui_authify1." + this.__uniq_id + ".current_project_index", effective_value);
}

this.#open_add_client_form = false;
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".open_add_client_form", this.#open_add_client_form);
const get_open_add_client_form_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".open_add_client_form");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".open_add_client_form") === undefined){
const effective_value = get_open_add_client_form_from_url !== undefined ? get_open_add_client_form_from_url : this.#open_add_client_form;
this._store.setState("ui_authify1." + this.__uniq_id + ".open_add_client_form", effective_value);
}

this.#open_add_project_form = false;
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".open_add_project_form", this.#open_add_project_form);
const get_open_add_project_form_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".open_add_project_form");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".open_add_project_form") === undefined){
const effective_value = get_open_add_project_form_from_url !== undefined ? get_open_add_project_form_from_url : this.#open_add_project_form;
this._store.setState("ui_authify1." + this.__uniq_id + ".open_add_project_form", effective_value);
}

this.#open_edit_client_form = false;
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".open_edit_client_form", this.#open_edit_client_form);
const get_open_edit_client_form_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".open_edit_client_form");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".open_edit_client_form") === undefined){
const effective_value = get_open_edit_client_form_from_url !== undefined ? get_open_edit_client_form_from_url : this.#open_edit_client_form;
this._store.setState("ui_authify1." + this.__uniq_id + ".open_edit_client_form", effective_value);
}

this.#theme = "dark";
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".theme", this.#theme);
const get_theme_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".theme");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".theme") === undefined){
const effective_value = get_theme_from_url !== undefined ? get_theme_from_url : this.#theme;
this._store.setState("ui_authify1." + this.__uniq_id + ".theme", effective_value);
}

this.#no_project = false;
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".no_project", this.#no_project);
const get_no_project_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".no_project");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".no_project") === undefined){
const effective_value = get_no_project_from_url !== undefined ? get_no_project_from_url : this.#no_project;
this._store.setState("ui_authify1." + this.__uniq_id + ".no_project", effective_value);
}

this.#valid_tokens = 6;
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".valid_tokens", this.#valid_tokens);
const get_valid_tokens_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".valid_tokens");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".valid_tokens") === undefined){
const effective_value = get_valid_tokens_from_url !== undefined ? get_valid_tokens_from_url : this.#valid_tokens;
this._store.setState("ui_authify1." + this.__uniq_id + ".valid_tokens", effective_value);
}

this.#expired_tokens = 4;
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".expired_tokens", this.#expired_tokens);
const get_expired_tokens_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".expired_tokens");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".expired_tokens") === undefined){
const effective_value = get_expired_tokens_from_url !== undefined ? get_expired_tokens_from_url : this.#expired_tokens;
this._store.setState("ui_authify1." + this.__uniq_id + ".expired_tokens", effective_value);
}

this.#total_items = 0;
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".total_items", this.#total_items);
const get_total_items_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".total_items");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".total_items") === undefined){
const effective_value = get_total_items_from_url !== undefined ? get_total_items_from_url : this.#total_items;
this._store.setState("ui_authify1." + this.__uniq_id + ".total_items", effective_value);
}

this.#valid_percentage = 60;
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".valid_percentage", this.#valid_percentage);
const get_valid_percentage_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".valid_percentage");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".valid_percentage") === undefined){
const effective_value = get_valid_percentage_from_url !== undefined ? get_valid_percentage_from_url : this.#valid_percentage;
this._store.setState("ui_authify1." + this.__uniq_id + ".valid_percentage", effective_value);
}

this.#expired_percentage = 40;
this._store.registerSchema("ui_authify1." + this.__uniq_id + ".expired_percentage", this.#expired_percentage);
const get_expired_percentage_from_url = getValueFromUrl("ui_authify1." + this.__uniq_id + ".expired_percentage");
if(this._store.getState("ui_authify1." + this.__uniq_id + ".expired_percentage") === undefined){
const effective_value = get_expired_percentage_from_url !== undefined ? get_expired_percentage_from_url : this.#expired_percentage;
this._store.setState("ui_authify1." + this.__uniq_id + ".expired_percentage", effective_value);
}
this.#key = authify_;


}
set key(val){this.#key = val;}
get key(){return this.#key;}
set selected_category(val){this.#selected_category = val;}
set current_client_index(val){this.#current_client_index = val;}
set current_client_id(val){this.#current_client_id = val;}
set current_project_scope(val){this.#current_project_scope = val;}
set current_project_index(val){this.#current_project_index = val;}
set open_add_client_form(val){this.#open_add_client_form = val;}
set open_add_project_form(val){this.#open_add_project_form = val;}
set open_edit_client_form(val){this.#open_edit_client_form = val;}
set theme(val){this.#theme = val;}
set no_project(val){this.#no_project = val;}
set valid_tokens(val){this.#valid_tokens = val;}
set expired_tokens(val){this.#expired_tokens = val;}
set total_items(val){this.#total_items = val;}
set valid_percentage(val){this.#valid_percentage = val;}
set expired_percentage(val){this.#expired_percentage = val;}
get selected_category(){return this.#selected_category;}
get current_client_index(){return this.#current_client_index;}
get current_client_id(){return this.#current_client_id;}
get current_project_scope(){return this.#current_project_scope;}
get current_project_index(){return this.#current_project_index;}
get open_add_client_form(){return this.#open_add_client_form;}
get open_add_project_form(){return this.#open_add_project_form;}
get open_edit_client_form(){return this.#open_edit_client_form;}
get theme(){return this.#theme;}
get no_project(){return this.#no_project;}
get valid_tokens(){return this.#valid_tokens;}
get expired_tokens(){return this.#expired_tokens;}
get total_items(){return this.#total_items;}
get valid_percentage(){return this.#valid_percentage;}
get expired_percentage(){return this.#expired_percentage;}






_subscribe() {




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".selected_category", (data) => {
this.#selected_category = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".current_client_index", (data) => {
this.#current_client_index = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".current_client_id", (data) => {
this.#current_client_id = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".current_project_scope", (data) => {
this.#current_project_scope = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".current_project_index", (data) => {
this.#current_project_index = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".open_add_client_form", (data) => {
this.#open_add_client_form = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".open_add_project_form", (data) => {
this.#open_add_project_form = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".open_edit_client_form", (data) => {
this.#open_edit_client_form = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".theme", (data) => {
this.#theme = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".no_project", (data) => {
this.#no_project = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".valid_tokens", (data) => {
this.#valid_tokens = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".expired_tokens", (data) => {
this.#expired_tokens = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".total_items", (data) => {
this.#total_items = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".valid_percentage", (data) => {
this.#valid_percentage = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + this.__uniq_id + ".expired_percentage", (data) => {
this.#expired_percentage = data;

this._renderQueue.enqueue(this);}));









}
initUI() {
const _call_back = null;









this._subscribe();





}



















destroy() {












this._store.deleteState("ui_authify1." + this.__uniq_id + ".selected_category");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".selected_category");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".current_client_index");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".current_client_index");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".current_client_id");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".current_client_id");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".current_project_scope");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".current_project_scope");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".current_project_index");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".current_project_index");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".open_add_client_form");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".open_add_client_form");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".open_add_project_form");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".open_add_project_form");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".open_edit_client_form");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".open_edit_client_form");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".theme");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".theme");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".no_project");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".no_project");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".valid_tokens");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".valid_tokens");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".expired_tokens");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".expired_tokens");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".total_items");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".total_items");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".valid_percentage");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".valid_percentage");
this._store.deleteState("ui_authify1." + this.__uniq_id + ".expired_percentage");
this._store.router._routes.delete("ui_authify1." + this.__uniq_id + ".expired_percentage");

this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_UiAuthify1(ui_authify1){
ui_authify1.obj = new UiAuthify1(ui_authify1);


}


class AsideSideBar2 { // Line_Number: 2
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof AsideSideBar2) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);

















this.#key = "side_bar";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_AsideSideBar2(aside_side_bar2){
aside_side_bar2.obj = new AsideSideBar2(aside_side_bar2);


}








class MainClients5 { // Line_Number: 30
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof MainClients5) {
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


this._onClick = this._onClick.bind(this);
this._el.addEventListener('click', this._onClick);














this.#key = "clients";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("main_clients5." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("main_clients5." + this.__uniq_id + ".pressed", this.#pressed);
const main_clients5_pressed_url_value = getValueFromUrl("main_clients5." + this.__uniq_id + ".pressed");
if(this._store.getState("main_clients5." + this.__uniq_id + ".pressed") === undefined){
const effective_value = main_clients5_pressed_url_value !== undefined ? main_clients5_pressed_url_value : this.#pressed;
this._store.setState("main_clients5." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("main_clients5." + this.__uniq_id + ".pressed", true);

let v_32210_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_32214_1 = v_32210_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_32214_1 + ".selected_category","clients");

let v_33232_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33236_1 = v_33232_1.__uniq_id;
let v_33236_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_33236_1 + ".valid_tokens");
let v_33242_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33246_1 = v_33242_1.__uniq_id;
let v_33246_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_33246_1 + ".valid_tokens");
let v_33251_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33255_1 = v_33251_1.__uniq_id;
let v_33255_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_33255_1 + ".expired_tokens");
let v_33249_1 = v_33246_1+v_33255_1;
let v_33240_1 = v_33249_1;
let v_33239_1 = v_33236_1/v_33240_1;

let v_33262_1 = v_33239_1*100;
let v_33222_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33226_1 = v_33222_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_33226_1 + ".valid_percentage",v_33262_1);

let v_34277_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34281_1 = v_34277_1.__uniq_id;
let v_34281_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_34281_1 + ".expired_tokens");
let v_34287_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34291_1 = v_34287_1.__uniq_id;
let v_34291_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_34291_1 + ".valid_tokens");
let v_34296_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34300_1 = v_34296_1.__uniq_id;
let v_34300_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_34300_1 + ".expired_tokens");
let v_34294_1 = v_34291_1+v_34300_1;
let v_34285_1 = v_34294_1;
let v_34284_1 = v_34281_1/v_34285_1;

let v_34307_1 = v_34284_1*100;
let v_34267_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34271_1 = v_34267_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_34271_1 + ".expired_percentage",v_34307_1);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("main_clients5." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("main_clients5." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("main_clients5." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_MainClients5(main_clients5){
main_clients5.obj = new MainClients5(main_clients5);


}


class Text6 { // Line_Number: 30






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text6) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_30196?.();




}
v_30196() {
const _call_back = null;
let v_30197 = this._el.closest(".main.clients.widget_container").obj?.key;
let v_30201_1 = "clients".toCapitalizeCase();
this._el.textContent = v_30201_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text6(text_6){
text_6.obj = new Text6(text_6);


}





class MainDashboard7 { // Line_Number: 30
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof MainDashboard7) {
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














this.#key = "dashboard";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("main_dashboard7." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("main_dashboard7." + this.__uniq_id + ".pressed", this.#pressed);
const main_dashboard7_pressed_url_value = getValueFromUrl("main_dashboard7." + this.__uniq_id + ".pressed");
if(this._store.getState("main_dashboard7." + this.__uniq_id + ".pressed") === undefined){
const effective_value = main_dashboard7_pressed_url_value !== undefined ? main_dashboard7_pressed_url_value : this.#pressed;
this._store.setState("main_dashboard7." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("main_dashboard7." + this.__uniq_id + ".pressed", true);

let v_32210_2 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_32214_2 = v_32210_2.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_32214_2 + ".selected_category","dashboard");

let v_33232_2 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33236_2 = v_33232_2.__uniq_id;
let v_33236_2 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_33236_2 + ".valid_tokens");
let v_33242_2 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33246_2 = v_33242_2.__uniq_id;
let v_33246_2 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_33246_2 + ".valid_tokens");
let v_33251_2 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33255_2 = v_33251_2.__uniq_id;
let v_33255_2 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_33255_2 + ".expired_tokens");
let v_33249_2 = v_33246_2+v_33255_2;
let v_33240_2 = v_33249_2;
let v_33239_2 = v_33236_2/v_33240_2;

let v_33262_2 = v_33239_2*100;
let v_33222_2 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33226_2 = v_33222_2.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_33226_2 + ".valid_percentage",v_33262_2);

let v_34277_2 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34281_2 = v_34277_2.__uniq_id;
let v_34281_2 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_34281_2 + ".expired_tokens");
let v_34287_2 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34291_2 = v_34287_2.__uniq_id;
let v_34291_2 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_34291_2 + ".valid_tokens");
let v_34296_2 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34300_2 = v_34296_2.__uniq_id;
let v_34300_2 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_34300_2 + ".expired_tokens");
let v_34294_2 = v_34291_2+v_34300_2;
let v_34285_2 = v_34294_2;
let v_34284_2 = v_34281_2/v_34285_2;

let v_34307_2 = v_34284_2*100;
let v_34267_2 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34271_2 = v_34267_2.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_34271_2 + ".expired_percentage",v_34307_2);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("main_dashboard7." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("main_dashboard7." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("main_dashboard7." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_MainDashboard7(main_dashboard7){
main_dashboard7.obj = new MainDashboard7(main_dashboard7);


}


class Text8 { // Line_Number: 30






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text8) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_30196?.();




}
v_30196() {
const _call_back = null;
let v_30197 = this._el.closest(".main.dashboard.widget_container").obj?.key;
let v_30201_2 = "dashboard".toCapitalizeCase();
this._el.textContent = v_30201_2;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text8(text_8){
text_8.obj = new Text8(text_8);


}





class MainTrash9 { // Line_Number: 30
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof MainTrash9) {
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


this._onClick = this._onClick.bind(this);
this._el.addEventListener('click', this._onClick);














this.#key = "trash";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("main_trash9." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("main_trash9." + this.__uniq_id + ".pressed", this.#pressed);
const main_trash9_pressed_url_value = getValueFromUrl("main_trash9." + this.__uniq_id + ".pressed");
if(this._store.getState("main_trash9." + this.__uniq_id + ".pressed") === undefined){
const effective_value = main_trash9_pressed_url_value !== undefined ? main_trash9_pressed_url_value : this.#pressed;
this._store.setState("main_trash9." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("main_trash9." + this.__uniq_id + ".pressed", true);

let v_32210_3 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_32214_3 = v_32210_3.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_32214_3 + ".selected_category","trash");

let v_33232_3 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33236_3 = v_33232_3.__uniq_id;
let v_33236_3 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_33236_3 + ".valid_tokens");
let v_33242_3 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33246_3 = v_33242_3.__uniq_id;
let v_33246_3 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_33246_3 + ".valid_tokens");
let v_33251_3 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33255_3 = v_33251_3.__uniq_id;
let v_33255_3 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_33255_3 + ".expired_tokens");
let v_33249_3 = v_33246_3+v_33255_3;
let v_33240_3 = v_33249_3;
let v_33239_3 = v_33236_3/v_33240_3;

let v_33262_3 = v_33239_3*100;
let v_33222_3 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33226_3 = v_33222_3.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_33226_3 + ".valid_percentage",v_33262_3);

let v_34277_3 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34281_3 = v_34277_3.__uniq_id;
let v_34281_3 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_34281_3 + ".expired_tokens");
let v_34287_3 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34291_3 = v_34287_3.__uniq_id;
let v_34291_3 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_34291_3 + ".valid_tokens");
let v_34296_3 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34300_3 = v_34296_3.__uniq_id;
let v_34300_3 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_34300_3 + ".expired_tokens");
let v_34294_3 = v_34291_3+v_34300_3;
let v_34285_3 = v_34294_3;
let v_34284_3 = v_34281_3/v_34285_3;

let v_34307_3 = v_34284_3*100;
let v_34267_3 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34271_3 = v_34267_3.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_34271_3 + ".expired_percentage",v_34307_3);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("main_trash9." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("main_trash9." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("main_trash9." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_MainTrash9(main_trash9){
main_trash9.obj = new MainTrash9(main_trash9);


}


class Text10 { // Line_Number: 30






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text10) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_30196?.();




}
v_30196() {
const _call_back = null;
let v_30197 = this._el.closest(".main.trash.widget_container").obj?.key;
let v_30201_3 = "trash".toCapitalizeCase();
this._el.textContent = v_30201_3;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text10(text_10){
text_10.obj = new Text10(text_10);


}





class MainLog11 { // Line_Number: 30
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof MainLog11) {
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


this._onClick = this._onClick.bind(this);
this._el.addEventListener('click', this._onClick);














this.#key = "log";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("main_log11." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("main_log11." + this.__uniq_id + ".pressed", this.#pressed);
const main_log11_pressed_url_value = getValueFromUrl("main_log11." + this.__uniq_id + ".pressed");
if(this._store.getState("main_log11." + this.__uniq_id + ".pressed") === undefined){
const effective_value = main_log11_pressed_url_value !== undefined ? main_log11_pressed_url_value : this.#pressed;
this._store.setState("main_log11." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("main_log11." + this.__uniq_id + ".pressed", true);

let v_32210_4 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_32214_4 = v_32210_4.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_32214_4 + ".selected_category","log");

let v_33232_4 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33236_4 = v_33232_4.__uniq_id;
let v_33236_4 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_33236_4 + ".valid_tokens");
let v_33242_4 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33246_4 = v_33242_4.__uniq_id;
let v_33246_4 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_33246_4 + ".valid_tokens");
let v_33251_4 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33255_4 = v_33251_4.__uniq_id;
let v_33255_4 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_33255_4 + ".expired_tokens");
let v_33249_4 = v_33246_4+v_33255_4;
let v_33240_4 = v_33249_4;
let v_33239_4 = v_33236_4/v_33240_4;

let v_33262_4 = v_33239_4*100;
let v_33222_4 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_33226_4 = v_33222_4.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_33226_4 + ".valid_percentage",v_33262_4);

let v_34277_4 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34281_4 = v_34277_4.__uniq_id;
let v_34281_4 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_34281_4 + ".expired_tokens");
let v_34287_4 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34291_4 = v_34287_4.__uniq_id;
let v_34291_4 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_34291_4 + ".valid_tokens");
let v_34296_4 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34300_4 = v_34296_4.__uniq_id;
let v_34300_4 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_34300_4 + ".expired_tokens");
let v_34294_4 = v_34291_4+v_34300_4;
let v_34285_4 = v_34294_4;
let v_34284_4 = v_34281_4/v_34285_4;

let v_34307_4 = v_34284_4*100;
let v_34267_4 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_34271_4 = v_34267_4.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_34271_4 + ".expired_percentage",v_34307_4);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("main_log11." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("main_log11." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("main_log11." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_MainLog11(main_log11){
main_log11.obj = new MainLog11(main_log11);


}


class Text12 { // Line_Number: 30






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text12) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_30196?.();




}
v_30196() {
const _call_back = null;
let v_30197 = this._el.closest(".main.log.widget_container").obj?.key;
let v_30201_4 = "log".toCapitalizeCase();
this._el.textContent = v_30201_4;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text12(text_12){
text_12.obj = new Text12(text_12);


}












class PageClients15 { // Line_Number: 3
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof PageClients15) {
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

















this.#key = "clients";
this.cb_createDynamicWidget1 = this.createDynamicWidget1?.bind(this);

}
set key(val){this.#key = val;}
get key(){return this.#key;}





async createDynamicWidget1(){
const widTemp = this._el.querySelector(".f_ContainerAllClients37");
const tempParent = widTemp.parentNode;

let v_1351319 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_1351328_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_1351328_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_1351328_1 + ".selected_category");
let v_1351324_1 = await authify_?.all_clients_seq(this.cb_createDynamicWidget1, v_1351328_1);




if(v_1351324_1){
for (let [_index, i] of v_1351324_1.entries()){
let container = widTemp.content.cloneNode(true).firstElementChild;
container.key = i;
container._index = _index + 1;
container.style.display = "none";
tempParent.insertBefore(container, widTemp);}
traverseAndExecute(findByAssoRef(this._el, "f_ContainerAllClients37"));
}}


_subscribe() {




let ui_authify1_uniq_id_v_1351328_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_1351328_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_1361334.bind(this)]);
}));


}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {




this.v_1361334();
}




v_1361334() {
this.createDynamicWidget1();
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

async function f_PageClients15(page_clients15){
page_clients15.obj = new PageClients15(page_clients15);


}











class Button19 { // Line_Number: 133




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Button19) {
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
this._store.subscribe("button_19." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_19." + this.__uniq_id + ".pressed", this.#pressed);
const button_19_pressed_url_value = getValueFromUrl("button_19." + this.__uniq_id + ".pressed");
if(this._store.getState("button_19." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_19_pressed_url_value !== undefined ? button_19_pressed_url_value : this.#pressed;
this._store.setState("button_19." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_19." + this.__uniq_id + ".pressed", true);


let ui_authify1_uniq_id_v_4114003_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_4114003_1 + ".open_add_client_form",true);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_19." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_19." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_19." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Button19(button_19){
button_19.obj = new Button19(button_19);


}






class FormAddClient21 { // Line_Number: 134
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof FormAddClient21) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);

















this.#key = "add_client";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_FormAddClient21(form_add_client21){
form_add_client21.obj = new FormAddClient21(form_add_client21);


}





class TextField23 { // Line_Number: 604






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof TextField23) {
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


let ui_authify1_uniq_id_v_6045647_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_6045647_1 + ".open_add_client_form", (data) => {
this._renderQueue.enqueue([this.v_6055653.bind(this)]);

}));







}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_6055653?.();


}


v_6055653() {
const _call_back = null;

let ui_authify1_uniq_id_v_6045647_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_6045647_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_6045647_1 + ".open_add_client_form");
let v_6045644_1 = !(v_6045647_1);

if(v_6045644_1){



this._el.value = "";
}
else{

this._el.classList.contains("condition_text_field_1_v_6055653") ? this._el.classList.remove("condition_text_field_1_v_6055653") : null;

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

async function f_TextField23(text_field_23){
text_field_23.obj = new TextField23(text_field_23);


}







class TextArea25 { // Line_Number: 608






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof TextArea25) {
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


let ui_authify1_uniq_id_v_6085693_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_6085693_1 + ".open_add_client_form", (data) => {
this._renderQueue.enqueue([this.v_6095699.bind(this)]);

}));







}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_6095699?.();


}


v_6095699() {
const _call_back = null;

let ui_authify1_uniq_id_v_6085693_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_6085693_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_6085693_1 + ".open_add_client_form");
let v_6085690_1 = !(v_6085693_1);

if(v_6085690_1){



this._el.value = "";
}
else{

this._el.classList.contains("condition_text_area_1_v_6095699") ? this._el.classList.remove("condition_text_area_1_v_6095699") : null;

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

async function f_TextArea25(text_area_25){
text_area_25.obj = new TextArea25(text_area_25);


}







class TextField27 { // Line_Number: 612






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof TextField27) {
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


let ui_authify1_uniq_id_v_6125734_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_6125734_1 + ".open_add_client_form", (data) => {
this._renderQueue.enqueue([this.v_6135740.bind(this)]);

}));







}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_6135740?.();


}


v_6135740() {
const _call_back = null;

let ui_authify1_uniq_id_v_6125734_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_6125734_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_6125734_1 + ".open_add_client_form");
let v_6125731_1 = !(v_6125734_1);

if(v_6125731_1){



this._el.value = "";
}
else{

this._el.classList.contains("condition_text_field_2_v_6135740") ? this._el.classList.remove("condition_text_field_2_v_6135740") : null;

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

async function f_TextField27(text_field_27){
text_field_27.obj = new TextField27(text_field_27);


}







class TextField29 { // Line_Number: 616






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof TextField29) {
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


let ui_authify1_uniq_id_v_6165775_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_6165775_1 + ".open_add_client_form", (data) => {
this._renderQueue.enqueue([this.v_6175781.bind(this)]);

}));







}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_6175781?.();


}


v_6175781() {
const _call_back = null;

let ui_authify1_uniq_id_v_6165775_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_6165775_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_6165775_1 + ".open_add_client_form");
let v_6165772_1 = !(v_6165775_1);

if(v_6165772_1){



this._el.value = "";
}
else{

this._el.classList.contains("condition_text_field_3_v_6175781") ? this._el.classList.remove("condition_text_field_3_v_6175781") : null;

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

async function f_TextField29(text_field_29){
text_field_29.obj = new TextField29(text_field_29);


}




class IconInfo30 { // Line_Number: 618
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof IconInfo30) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);

















this.#key = "info";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_IconInfo30(icon_info30){
icon_info30.obj = new IconInfo30(icon_info30);


}










class Button33 { // Line_Number: 621




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Button33) {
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
this._store.subscribe("button_33." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_33." + this.__uniq_id + ".pressed", this.#pressed);
const button_33_pressed_url_value = getValueFromUrl("button_33." + this.__uniq_id + ".pressed");
if(this._store.getState("button_33." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_33_pressed_url_value !== undefined ? button_33_pressed_url_value : this.#pressed;
this._store.setState("button_33." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





async _onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_33." + this.__uniq_id + ".pressed", true);
let v_4224070 = this._el.closest(".ui.authify.widget_container").obj?.key;


let v_4244086_1_parent_selector_ident = this._el.closest("#form_add_client21") || this._el.querySelector("#form_add_client21")
let v_4244086_1 = v_4244086_1_parent_selector_ident ? findNearestMatchesPerBranch(v_4244086_1_parent_selector_ident, "#text_field_23")[0] : null;
if(!v_4244086_1) return;
let v_4244090_1 = v_4244086_1?.["value"];

let v_4254099_1_parent_selector_ident = this._el.closest("#form_add_client21") || this._el.querySelector("#form_add_client21")
let v_4254099_1 = v_4254099_1_parent_selector_ident ? findNearestMatchesPerBranch(v_4254099_1_parent_selector_ident, "#text_area_25")[0] : null;
if(!v_4254099_1) return;
let v_4254103_1 = v_4254099_1?.["value"];

let v_4264112_1_parent_selector_ident = this._el.closest("#form_add_client21") || this._el.querySelector("#form_add_client21")
let v_4264112_1 = v_4264112_1_parent_selector_ident ? findNearestMatchesPerBranch(v_4264112_1_parent_selector_ident, "#text_field_27")[0] : null;
if(!v_4264112_1) return;
let v_4264116_1 = v_4264112_1?.["value"];

let v_4274125_1_parent_selector_ident = this._el.closest("#form_add_client21") || this._el.querySelector("#form_add_client21")
let v_4274125_1 = v_4274125_1_parent_selector_ident ? findNearestMatchesPerBranch(v_4274125_1_parent_selector_ident, "#text_field_29")[0] : null;
if(!v_4274125_1) return;
let v_4274129_1 = v_4274125_1?.["value"];

let v_4234075_1 = await authify_?.add_client(_call_back, 1, v_4244090_1, v_4254103_1, v_4264116_1, v_4274129_1, 0);






let ui_authify1_uniq_id_v_4294138_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_4294138_1 + ".open_add_client_form",false);



let ui_authify1_uniq_id_v_4304145_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_4304145_1 + ".selected_category","clients");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_33." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_33." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_33." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Button33(button_33){
button_33.obj = new Button33(button_33);


}






class Button35 { // Line_Number: 622




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Button35) {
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
this._store.subscribe("button_35." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_35." + this.__uniq_id + ".pressed", this.#pressed);
const button_35_pressed_url_value = getValueFromUrl("button_35." + this.__uniq_id + ".pressed");
if(this._store.getState("button_35." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_35_pressed_url_value !== undefined ? button_35_pressed_url_value : this.#pressed;
this._store.setState("button_35." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_35." + this.__uniq_id + ".pressed", true);


let ui_authify1_uniq_id_v_4164037_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_4164037_1 + ".open_add_client_form",false);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_35." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_35." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_35." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Button35(button_35){
button_35.obj = new Button35(button_35);


}







class ContainerAllClients37 { // Line_Number: 136
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerAllClients37) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = this._el._index;





this._unsubscribeFns = [];

appContext.register(this._el, this);


this._onClick = this._onClick.bind(this);
this._el.addEventListener('click', this._onClick);














this.#key = this._el.key;


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("container_all_clients37." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("container_all_clients37." + this.__uniq_id + ".pressed", this.#pressed);
const container_all_clients37_pressed_url_value = getValueFromUrl("container_all_clients37." + this.__uniq_id + ".pressed");
if(this._store.getState("container_all_clients37." + this.__uniq_id + ".pressed") === undefined){
const effective_value = container_all_clients37_pressed_url_value !== undefined ? container_all_clients37_pressed_url_value : this.#pressed;
this._store.setState("container_all_clients37." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("container_all_clients37." + this.__uniq_id + ".pressed", true);

let v_1411382_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_1411386_1 = v_1411382_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_1411386_1 + ".selected_category","client_overview");

let v_1421403 = this._el.closest(".container.widget_container").obj?.key;

let v_1421404_1 = v_1421403?.id;




let v_1421394_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_1421398_1 = v_1421394_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_1421398_1 + ".current_client_index",v_1421404_1);

let v_1431417 = this._el.closest(".container.widget_container").obj?.key;

let v_1431418_1 = v_1431417?.client_id;




let v_1431408_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_1431412_1 = v_1431408_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_1431412_1 + ".current_client_id",v_1431418_1);

let element = document.getElementById("ui_authify1")
traverseAndExecute(element);
appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("container_all_clients37." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("container_all_clients37." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("container_all_clients37." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerAllClients37(container_all_clients37){
container_all_clients37.obj = new ContainerAllClients37(container_all_clients37);


}


class Text38 { // Line_Number: 136






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text38) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_1361342 = this.v_1361342?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_1361342?.();




}
async v_1361342() {
const _call_back = null;
let v_1361343 = this._el.closest(".container.widget_container").obj?.key;

let v_1361344_1 = v_1361343?.name;
v_1361343?.nameCB(this.cb_v_1361342);



this._el.textContent = v_1361344_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text38(text_38){
text_38.obj = new Text38(text_38);


}




class Text39 { // Line_Number: 137






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text39) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_1371356 = this.v_1371356?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_1371356?.();




}
async v_1371356() {
const _call_back = null;
let v_1371357 = this._el.closest(".container.widget_container").obj?.key;

let v_1371358_1 = v_1371357?.description;
v_1371357?.descriptionCB(this.cb_v_1371356);



this._el.textContent = v_1371358_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text39(text_39){
text_39.obj = new Text39(text_39);


}











class PageClientInfo42 { // Line_Number: 3
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof PageClientInfo42) {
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

















this.#key = "client_info";
this.cb_createDynamicWidget1 = this.createDynamicWidget1?.bind(this);

}
set key(val){this.#key = val;}
get key(){return this.#key;}





async createDynamicWidget1(){
const widTemp = this._el.querySelector(".f_ContainerCurrentClient43");
const tempParent = widTemp.parentNode;

let v_1481468 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_1481477_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_1481477_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_1481477_1 + ".current_client_index");
let v_1481473_1 = await authify_?.current_client_seq(this.cb_createDynamicWidget1, v_1481477_1);




if(v_1481473_1){
for (let [_index, i] of v_1481473_1.entries()){
let container = widTemp.content.cloneNode(true).firstElementChild;
container.key = i;
container._index = _index + 1;
container.style.display = "none";
tempParent.insertBefore(container, widTemp);}
traverseAndExecute(findByAssoRef(this._el, "f_ContainerCurrentClient43"));
}}


_subscribe() {




let ui_authify1_uniq_id_v_1481477_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_1481477_1 + ".current_client_index", (data) => {
this._renderQueue.enqueue([this.v_1491483.bind(this)]);
}));


}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {




this.v_1491483();
}




v_1491483() {
this.createDynamicWidget1();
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

async function f_PageClientInfo42(page_client_info42){
page_client_info42.obj = new PageClientInfo42(page_client_info42);


}


class ContainerCurrentClient43 { // Line_Number: 149
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerCurrentClient43) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = this._el._index;







appContext.register(this._el, this);

















this.#key = this._el.key;


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerCurrentClient43(container_current_client43){
container_current_client43.obj = new ContainerCurrentClient43(container_current_client43);


}


class FormEditClient44 { // Line_Number: 149
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof FormEditClient44) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);

















this.#key = "edit_client";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_FormEditClient44(form_edit_client44){
form_edit_client44.obj = new FormEditClient44(form_edit_client44);


}





class TextField46 { // Line_Number: 687






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof TextField46) {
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


let ui_authify1_uniq_id_v_6876522_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_6896546_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_6876522_1 + ".open_edit_client_form", (data) => {
this._renderQueue.enqueue([this.v_6886528.bind(this), this.v_6906550.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_6896546_1 + ".open_edit_client_form", (data) => {
this._renderQueue.enqueue([this.v_6886528.bind(this), this.v_6906550.bind(this)]);

}));







}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_6886528?.();
this.v_6906550?.();


}


v_6886528() {
const _call_back = null;

let ui_authify1_uniq_id_v_6876522_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_6876522_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_6876522_1 + ".open_edit_client_form");
let v_6876519_1 = !(v_6876522_1);

if(v_6876519_1){



this._el.value = "";
}
else{

this._el.classList.contains("condition_text_field_1_v_6886528") ? this._el.classList.remove("condition_text_field_1_v_6886528") : null;

}
}
v_6906550() {
const _call_back = null;

let ui_authify1_uniq_id_v_6896546_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_6896546_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_6896546_1 + ".open_edit_client_form");

if(v_6896546_1){


let v_6906553 = this._el.closest(".container.widget_container").obj?.key;

let v_6906554_1 = v_6906553?.name;




this._el.value = v_6906554_1;
}
else{

this._el.classList.contains("condition_text_field_1_v_6906550") ? this._el.classList.remove("condition_text_field_1_v_6906550") : null;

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

async function f_TextField46(text_field_46){
text_field_46.obj = new TextField46(text_field_46);


}







class TextArea48 { // Line_Number: 693






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof TextArea48) {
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


let ui_authify1_uniq_id_v_6936589_1 = document.getElementById("ui_authify1").obj.__uniq_id;

let ui_authify1_uniq_id_v_6956613_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_6936589_1 + ".open_edit_client_form", (data) => {
this._renderQueue.enqueue([this.v_6946595.bind(this), this.v_6966617.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_6956613_1 + ".open_edit_client_form", (data) => {
this._renderQueue.enqueue([this.v_6946595.bind(this), this.v_6966617.bind(this)]);

}));







}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_6946595?.();
this.v_6966617?.();


}


v_6946595() {
const _call_back = null;

let ui_authify1_uniq_id_v_6936589_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_6936589_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_6936589_1 + ".open_edit_client_form");
let v_6936586_1 = !(v_6936589_1);

if(v_6936586_1){



this._el.value = "";
}
else{

this._el.classList.contains("condition_text_area_1_v_6946595") ? this._el.classList.remove("condition_text_area_1_v_6946595") : null;

}
}
v_6966617() {
const _call_back = null;

let ui_authify1_uniq_id_v_6956613_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_6956613_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_6956613_1 + ".open_edit_client_form");

if(v_6956613_1){


let v_6966620 = this._el.closest(".container.widget_container").obj?.key;

let v_6966621_1 = v_6966620?.description;




this._el.value = v_6966621_1;
}
else{

this._el.classList.contains("condition_text_area_1_v_6966617") ? this._el.classList.remove("condition_text_area_1_v_6966617") : null;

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

async function f_TextArea48(text_area_48){
text_area_48.obj = new TextArea48(text_area_48);


}




class Button49 { // Line_Number: 697




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Button49) {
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
this._store.subscribe("button_49." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_49." + this.__uniq_id + ".pressed", this.#pressed);
const button_49_pressed_url_value = getValueFromUrl("button_49." + this.__uniq_id + ".pressed");
if(this._store.getState("button_49." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_49_pressed_url_value !== undefined ? button_49_pressed_url_value : this.#pressed;
this._store.setState("button_49." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





async _onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_49." + this.__uniq_id + ".pressed", true);

console.log("VVVVVVVVVVVV");
let v_5234884 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_5244893_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_5244893_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_5244893_1 + ".current_client_index");

let v_5254903_1_parent_selector_ident = this._el.closest("#form_edit_client44") || this._el.querySelector("#form_edit_client44")
let v_5254903_1 = v_5254903_1_parent_selector_ident ? findNearestMatchesPerBranch(v_5254903_1_parent_selector_ident, "#text_field_46")[0] : null;
if(!v_5254903_1) return;
let v_5254907_1 = v_5254903_1?.["value"];

let v_5264916_1_parent_selector_ident = this._el.closest("#form_edit_client44") || this._el.querySelector("#form_edit_client44")
let v_5264916_1 = v_5264916_1_parent_selector_ident ? findNearestMatchesPerBranch(v_5264916_1_parent_selector_ident, "#text_area_48")[0] : null;
if(!v_5264916_1) return;
let v_5264920_1 = v_5264916_1?.["value"];
let v_5244889_1 = await authify_?.edit_client(_call_back, v_5244893_1, v_5254907_1, v_5264920_1);






let ui_authify1_uniq_id_v_5274925_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5274925_1 + ".open_edit_client_form",false);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_49." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_49." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_49." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Button49(button_49){
button_49.obj = new Button49(button_49);


}






class Button51 { // Line_Number: 699




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Button51) {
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
this._store.subscribe("button_51." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_51." + this.__uniq_id + ".pressed", this.#pressed);
const button_51_pressed_url_value = getValueFromUrl("button_51." + this.__uniq_id + ".pressed");
if(this._store.getState("button_51." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_51_pressed_url_value !== undefined ? button_51_pressed_url_value : this.#pressed;
this._store.setState("button_51." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_51." + this.__uniq_id + ".pressed", true);


let ui_authify1_uniq_id_v_7006668_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_7006668_1 + ".open_edit_client_form",false);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_51." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_51." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_51." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Button51(button_51){
button_51.obj = new Button51(button_51);


}







class ButtonBack53 { // Line_Number: 151
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonBack53) {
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














this.#key = "back";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_back53." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_back53." + this.__uniq_id + ".pressed", this.#pressed);
const button_back53_pressed_url_value = getValueFromUrl("button_back53." + this.__uniq_id + ".pressed");
if(this._store.getState("button_back53." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_back53_pressed_url_value !== undefined ? button_back53_pressed_url_value : this.#pressed;
this._store.setState("button_back53." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_back53." + this.__uniq_id + ".pressed", true);

let v_5795358_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_5795362_1 = v_5795358_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5795362_1 + ".selected_category","client_overview");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_back53." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_back53." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_back53." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonBack53(button_back53){
button_back53.obj = new ButtonBack53(button_back53);


}






class Button55 { // Line_Number: 153




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Button55) {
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
this._store.subscribe("button_55." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_55." + this.__uniq_id + ".pressed", this.#pressed);
const button_55_pressed_url_value = getValueFromUrl("button_55." + this.__uniq_id + ".pressed");
if(this._store.getState("button_55." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_55_pressed_url_value !== undefined ? button_55_pressed_url_value : this.#pressed;
this._store.setState("button_55." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_55." + this.__uniq_id + ".pressed", true);

let v_1551527_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_1551531_1 = v_1551527_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_1551531_1 + ".open_edit_client_form",true);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_55." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_55." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_55." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Button55(button_55){
button_55.obj = new Button55(button_55);


}











class ButtonLog59 { // Line_Number: 159
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonLog59) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);

















this.#key = "log";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonLog59(button_log59){
button_log59.obj = new ButtonLog59(button_log59);


}






class Text61 { // Line_Number: 160






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text61) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_1601580 = this.v_1601580?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_1601580?.();




}
async v_1601580() {
const _call_back = null;
let v_1601581 = this._el.closest(".container.widget_container").obj?.key;

let v_1601582_1 = v_1601581?.name;
v_1601581?.nameCB(this.cb_v_1601580);



this._el.textContent = v_1601582_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text61(text_61){
text_61.obj = new Text61(text_61);


}




class Text62 { // Line_Number: 161






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text62) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_1611593 = this.v_1611593?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_1611593?.();




}
async v_1611593() {
const _call_back = null;
let v_1611594 = this._el.closest(".container.widget_container").obj?.key;

let v_1611595_1 = v_1611594?.description;
v_1611594?.descriptionCB(this.cb_v_1611593);



this._el.textContent = v_1611595_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text62(text_62){
text_62.obj = new Text62(text_62);


}




class Text63 { // Line_Number: 162






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text63) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_1621606 = this.v_1621606?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_1621606?.();




}
async v_1621606() {
const _call_back = null;
let v_1621607 = this._el.closest(".container.widget_container").obj?.key;

let v_1621608_1 = v_1621607?.client_id;
v_1621607?.client_idCB(this.cb_v_1621606);



this._el.textContent = v_1621608_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text63(text_63){
text_63.obj = new Text63(text_63);


}




class Text64 { // Line_Number: 163






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text64) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_1631619 = this.v_1631619?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_1631619?.();




}
async v_1631619() {
const _call_back = null;
let v_1631620 = this._el.closest(".container.widget_container").obj?.key;

let v_1631621_1 = v_1631620?.client_secret;
v_1631620?.client_secretCB(this.cb_v_1631619);



this._el.textContent = v_1631621_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text64(text_64){
text_64.obj = new Text64(text_64);


}













class ContainerProjects68 { // Line_Number: 168
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerProjects68) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);

















this.#key = "projects";
this.cb_createDynamicWidget1 = this.createDynamicWidget1?.bind(this);

}
set key(val){this.#key = val;}
get key(){return this.#key;}





async createDynamicWidget1(){
const widTemp = this._el.querySelector(".f_ContainerAllProjects72");
const tempParent = widTemp.parentNode;

let v_1711692 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_1711701_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_1711701_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_1711701_1 + ".current_client_index");
let v_1711697_1 = await authify_?.all_projects_seq(this.cb_createDynamicWidget1, v_1711701_1);




if(v_1711697_1){
for (let [_index, i] of v_1711697_1.entries()){
let container = widTemp.content.cloneNode(true).firstElementChild;
container.key = i;
container._index = _index + 1;
container.style.display = "none";
tempParent.insertBefore(container, widTemp);}
traverseAndExecute(findByAssoRef(this._el, "f_ContainerAllProjects72"));
}}


_subscribe() {




let ui_authify1_uniq_id_v_1711701_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_1711701_1 + ".current_client_index", (data) => {
this._renderQueue.enqueue([this.v_1731707.bind(this)]);
}));


}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {




this.v_1731707();
}




v_1731707() {
this.createDynamicWidget1();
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

async function f_ContainerProjects68(container_projects68){
container_projects68.obj = new ContainerProjects68(container_projects68);


}


class ButtonAddProject69 { // Line_Number: 169
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonAddProject69) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);

















this.#key = "add_project";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonAddProject69(button_add_project69){
button_add_project69.obj = new ButtonAddProject69(button_add_project69);


}









class ContainerAllProjects72 { // Line_Number: 173
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerAllProjects72) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = this._el._index;





this._unsubscribeFns = [];

appContext.register(this._el, this);


this._onClick = this._onClick.bind(this);
this._el.addEventListener('click', this._onClick);














this.#key = this._el.key;


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("container_all_projects72." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("container_all_projects72." + this.__uniq_id + ".pressed", this.#pressed);
const container_all_projects72_pressed_url_value = getValueFromUrl("container_all_projects72." + this.__uniq_id + ".pressed");
if(this._store.getState("container_all_projects72." + this.__uniq_id + ".pressed") === undefined){
const effective_value = container_all_projects72_pressed_url_value !== undefined ? container_all_projects72_pressed_url_value : this.#pressed;
this._store.setState("container_all_projects72." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("container_all_projects72." + this.__uniq_id + ".pressed", true);
let v_1831819 = this._el.closest(".container.widget_container").obj?.key;

let v_1831820_1 = v_1831819?.project_id;




let v_1831810_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_1831814_1 = v_1831810_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_1831814_1 + ".current_project_index",v_1831820_1);


let v_1841825_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_1841829_1 = v_1841825_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_1841829_1 + ".selected_category","project_info");

let element = document.getElementById("ui_authify1")
traverseAndExecute(element);
appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("container_all_projects72." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("container_all_projects72." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("container_all_projects72." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerAllProjects72(container_all_projects72){
container_all_projects72.obj = new ContainerAllProjects72(container_all_projects72);


}


class Text73 { // Line_Number: 173






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text73) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_1731715 = this.v_1731715?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_1731715?.();




}
async v_1731715() {
const _call_back = null;
let v_1731716 = this._el.closest(".container.widget_container").obj?.key;

let v_1731717_1 = v_1731716?.name;
v_1731716?.nameCB(this.cb_v_1731715);



this._el.textContent = v_1731717_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text73(text_73){
text_73.obj = new Text73(text_73);


}




class Text74 { // Line_Number: 174






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text74) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_1741729 = this.v_1741729?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_1741729?.();




}
async v_1741729() {
const _call_back = null;
let v_1741730 = this._el.closest(".container.widget_container").obj?.key;

let v_1741731_1 = v_1741730?.description;
v_1741730?.descriptionCB(this.cb_v_1741729);



this._el.textContent = v_1741731_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text74(text_74){
text_74.obj = new Text74(text_74);


}







class Text76 { // Line_Number: 177






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text76) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);





















this.cb_v_1781759 = this.v_1781759?.bind(this);
this.cb_v_1801780 = this.v_1801780?.bind(this);

}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {


this.v_1781759?.();
this.v_1801780?.();


}


v_1781759() {
const _call_back = null;
let v_1771754 = this._el.closest(".container.widget_container").obj?.key;

let v_1771755_1 = v_1771754?.is_valid;




v_1771754?.is_validCB(this.cb_v_1781759);
if(v_1771755_1){



this._el.textContent = "Valid";
}
else{

this._el.classList.contains("condition_text_4_v_1781759") ? this._el.classList.remove("condition_text_4_v_1781759") : null;

}
}
v_1801780() {
const _call_back = null;
let v_1791773 = this._el.closest(".container.widget_container").obj?.key;

let v_1791774_1 = v_1791773?.is_valid;




let v_1791771_1 = !(v_1791774_1);
v_1791773?.is_validCB(this.cb_v_1801780);
if(v_1791771_1){



this._el.textContent = "Expired";
}
else{

this._el.classList.contains("condition_text_4_v_1801780") ? this._el.classList.remove("condition_text_4_v_1801780") : null;

}
}



















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text76(text_76){
text_76.obj = new Text76(text_76);


}




class Text77 { // Line_Number: 181






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text77) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_1811801 = this.v_1811801?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_1811801?.();




}
async v_1811801() {
const _call_back = null;
let v_1811802 = this._el.closest(".container.widget_container").obj?.key;

let v_1811803_1 = v_1811802?.created_time;
v_1811802?.created_timeCB(this.cb_v_1811801);



this._el.textContent = v_1811803_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text77(text_77){
text_77.obj = new Text77(text_77);


}








class PageLog78 { // Line_Number: 3
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof PageLog78) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 3;







appContext.register(this._el, this);

















this.#key = "log";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_PageLog78(page_log78){
page_log78.obj = new PageLog78(page_log78);


}


class ContainerHeaderLog79 { // Line_Number: 191
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerHeaderLog79) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);

















this.#key = "header_log";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerHeaderLog79(container_header_log79){
container_header_log79.obj = new ContainerHeaderLog79(container_header_log79);


}





















class ContainerLogParent86 { // Line_Number: 198
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerLogParent86) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);

















this.#key = "log_parent";
this.cb_createDynamicWidget1 = this.createDynamicWidget1?.bind(this);

}
set key(val){this.#key = val;}
get key(){return this.#key;}





async createDynamicWidget1(){
const widTemp = this._el.querySelector(".f_ContainerAllLog87");
const tempParent = widTemp.parentNode;

let v_1981959 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_1981967_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_1981967_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_1981967_1 + ".selected_category");
let v_1981963_1 = await authify_?.all_log_seq(this.cb_createDynamicWidget1, v_1981967_1);




if(v_1981963_1){
for (let [_index, i] of v_1981963_1.entries()){
let container = widTemp.content.cloneNode(true).firstElementChild;
container.key = i;
container._index = _index + 1;
container.style.display = "none";
tempParent.insertBefore(container, widTemp);}
traverseAndExecute(findByAssoRef(this._el, "f_ContainerAllLog87"));
}}


_subscribe() {




let ui_authify1_uniq_id_v_1981967_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_1981967_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_1991973.bind(this)]);
}));


}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {




this.v_1991973();
}




v_1991973() {
this.createDynamicWidget1();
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

async function f_ContainerLogParent86(container_log_parent86){
container_log_parent86.obj = new ContainerLogParent86(container_log_parent86);


}


class ContainerAllLog87 { // Line_Number: 199
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerAllLog87) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = this._el._index;







appContext.register(this._el, this);

















this.#key = this._el.key;


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerAllLog87(container_all_log87){
container_all_log87.obj = new ContainerAllLog87(container_all_log87);


}


class Text88 { // Line_Number: 199






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text88) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_1991981 = this.v_1991981?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_1991981?.();




}
async v_1991981() {
const _call_back = null;
let v_1991982 = this._el.closest(".container.widget_container").obj?.key;

let v_1991983_1 = v_1991982?.action;
v_1991982?.actionCB(this.cb_v_1991981);



let v_1991989_1 = v_1991983_1?.toString();
this._el.textContent = v_1991989_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text88(text_88){
text_88.obj = new Text88(text_88);


}




class Text89 { // Line_Number: 200






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text89) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2002002 = this.v_2002002?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2002002?.();




}
async v_2002002() {
const _call_back = null;
let v_2002003 = this._el.closest(".container.widget_container").obj?.key;

let v_2002004_1 = v_2002003?.project_name;
v_2002003?.project_nameCB(this.cb_v_2002002);



this._el.textContent = v_2002004_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text89(text_89){
text_89.obj = new Text89(text_89);


}




class Text90 { // Line_Number: 201






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text90) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2012015 = this.v_2012015?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2012015?.();




}
async v_2012015() {
const _call_back = null;
let v_2012016 = this._el.closest(".container.widget_container").obj?.key;

let v_2012017_1 = v_2012016?.client_name;
v_2012016?.client_nameCB(this.cb_v_2012015);



this._el.textContent = v_2012017_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text90(text_90){
text_90.obj = new Text90(text_90);


}




class Text91 { // Line_Number: 202






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text91) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2022028 = this.v_2022028?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2022028?.();




}
async v_2022028() {
const _call_back = null;
let v_2022029 = this._el.closest(".container.widget_container").obj?.key;

let v_2022030_1 = v_2022029?.time;
v_2022029?.timeCB(this.cb_v_2022028);



let v_2022036_1 = v_2022030_1?.toString();
this._el.textContent = v_2022036_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text91(text_91){
text_91.obj = new Text91(text_91);


}







class PageDashboard92 { // Line_Number: 3
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof PageDashboard92) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 4;







appContext.register(this._el, this);

















this.#key = "dashboard";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_PageDashboard92(page_dashboard92){
page_dashboard92.obj = new PageDashboard92(page_dashboard92);


}









class IconSun96 { // Line_Number: 47
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof IconSun96) {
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














this.#key = "sun";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("icon_sun96." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("icon_sun96." + this.__uniq_id + ".pressed", this.#pressed);
const icon_sun96_pressed_url_value = getValueFromUrl("icon_sun96." + this.__uniq_id + ".pressed");
if(this._store.getState("icon_sun96." + this.__uniq_id + ".pressed") === undefined){
const effective_value = icon_sun96_pressed_url_value !== undefined ? icon_sun96_pressed_url_value : this.#pressed;
this._store.setState("icon_sun96." + this.__uniq_id + ".pressed", effective_value);
}






this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("icon_sun96." + this.__uniq_id + ".pressed", true);

const v_5985577_1 =  () => {


let ui_authify1_uniq_id_v_5985573_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5985573_1 + ".theme","light");

return v_5985577_1;
}

let v_5985571_1 =  (() => { 
if(v_5985577_1()){



let ui_authify1_uniq_id_v_5985573_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5985573_1 + ".theme","light");

return ;
}
else{



let ui_authify1_uniq_id_v_6005593_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_6005593_1 + ".theme","dark");

return ;
}
})();

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("icon_sun96." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("icon_sun96." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("icon_sun96." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_IconSun96(icon_sun96){
icon_sun96.obj = new IconSun96(icon_sun96);


}





class Container97 { // Line_Number: 49






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Container97) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);


















this.cb_createDynamicWidget1 = this.createDynamicWidget1?.bind(this);

}







async createDynamicWidget1(){
const widTemp = this._el.querySelector(".f_ContainerAllWeekActivity109");
const tempParent = widTemp.parentNode;

let v_60506 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_60515_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_60515_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_60515_1 + ".selected_category");
let v_60511_1 = await authify_?.all_week_activity_seq(this.cb_createDynamicWidget1, v_60515_1);




if(v_60511_1){
for (let [_index, i] of v_60511_1.entries()){
let container = widTemp.content.cloneNode(true).firstElementChild;
container.key = i;
container._index = _index + 1;
container.style.display = "none";
tempParent.insertBefore(container, widTemp);}
traverseAndExecute(findByAssoRef(this._el, "f_ContainerAllWeekActivity109"));
}}


_subscribe() {




let ui_authify1_uniq_id_v_60515_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_60515_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_60504.bind(this)]);
}));


}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {




this.v_60504();
}




v_60504() {
this.createDynamicWidget1();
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

async function f_Container97(container_97){
container_97.obj = new Container97(container_97);


}



































class ContainerAllWeekActivity109 { // Line_Number: 60
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerAllWeekActivity109) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = this._el._index;







appContext.register(this._el, this);

















this.#key = this._el.key;


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerAllWeekActivity109(container_all_week_activity109){
container_all_week_activity109.obj = new ContainerAllWeekActivity109(container_all_week_activity109);


}












class Text113 { // Line_Number: 66






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text113) {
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
let v_66558_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_66562_1 = v_66558_1.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_66562_1 + ".valid_tokens", (data) => {
this._renderQueue.enqueue([this.v_66556?.bind(this)]);

}));








}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {
this.v_66556?.();




}
v_66556() {
const _call_back = null;
let v_66558_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_66562_1 = v_66558_1.__uniq_id;
let v_66562_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_66562_1 + ".valid_tokens");
let v_66568_1 = v_66562_1?.toString();
this._el.textContent = v_66568_1;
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

async function f_Text113(text_113){
text_113.obj = new Text113(text_113);


}







class Text115 { // Line_Number: 68






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text115) {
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
let v_68592_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_68596_1 = v_68592_1.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_68596_1 + ".expired_tokens", (data) => {
this._renderQueue.enqueue([this.v_68590?.bind(this)]);

}));








}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {
this.v_68590?.();




}
v_68590() {
const _call_back = null;
let v_68592_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_68596_1 = v_68592_1.__uniq_id;
let v_68596_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_68596_1 + ".expired_tokens");
let v_68602_1 = v_68596_1?.toString();
this._el.textContent = v_68602_1;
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

async function f_Text115(text_115){
text_115.obj = new Text115(text_115);


}




class Text116 { // Line_Number: 69






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text116) {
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
let v_69618_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_69622_1 = v_69618_1.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_69622_1 + ".valid_percentage", (data) => {
this._renderQueue.enqueue([this.v_69614?.bind(this)]);

}));








}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {
this.v_69614?.();




}
v_69614() {
const _call_back = null;

let v_69618_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_69622_1 = v_69618_1.__uniq_id;
let v_69622_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_69622_1 + ".valid_percentage");
let v_69628_1 = v_69622_1?.toString();


let v_69635_1 = v_69628_1.slice(1-1, 5);
let v_69616_1 = " ("+v_69635_1;

let v_69657_1 = v_69616_1+"%)";
this._el.textContent = v_69657_1;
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

async function f_Text116(text_116){
text_116.obj = new Text116(text_116);


}




class Text117 { // Line_Number: 70






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text117) {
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
let v_70673_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_70677_1 = v_70673_1.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_70677_1 + ".expired_percentage", (data) => {
this._renderQueue.enqueue([this.v_70669?.bind(this)]);

}));








}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {
this.v_70669?.();




}
v_70669() {
const _call_back = null;

let v_70673_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_70677_1 = v_70673_1.__uniq_id;
let v_70677_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_70677_1 + ".expired_percentage");
let v_70683_1 = v_70677_1?.toString();


let v_70690_1 = v_70683_1.slice(1-1, 5);
let v_70671_1 = " ("+v_70690_1;

let v_70712_1 = v_70671_1+"%)";
this._el.textContent = v_70712_1;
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

async function f_Text117(text_117){
text_117.obj = new Text117(text_117);


}








class Container119 { // Line_Number: 75






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Container119) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);


















this.cb_createDynamicWidget1 = this.createDynamicWidget1?.bind(this);

}







async createDynamicWidget1(){
const widTemp = this._el.querySelector(".f_ContainerAllClients121");
const tempParent = widTemp.parentNode;

let v_76748 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_76757_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_76757_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_76757_1 + ".selected_category");
let v_76753_1 = await authify_?.all_clients_seq(this.cb_createDynamicWidget1, v_76757_1);




if(v_76753_1){
for (let [_index, i] of v_76753_1.entries()){
let container = widTemp.content.cloneNode(true).firstElementChild;
container.key = i;
container._index = _index + 1;
container.style.display = "none";
tempParent.insertBefore(container, widTemp);}
traverseAndExecute(findByAssoRef(this._el, "f_ContainerAllClients121"));
}}


_subscribe() {




let ui_authify1_uniq_id_v_76757_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_76757_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_77763.bind(this)]);
}));


}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {




this.v_77763();
}




v_77763() {
this.createDynamicWidget1();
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

async function f_Container119(container_119){
container_119.obj = new Container119(container_119);


}





class ContainerAllClients121 { // Line_Number: 77
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerAllClients121) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = this._el._index;







appContext.register(this._el, this);

















this.#key = this._el.key;


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerAllClients121(container_all_clients121){
container_all_clients121.obj = new ContainerAllClients121(container_all_clients121);


}


class Text122 { // Line_Number: 77






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text122) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_77771 = this.v_77771?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_77771?.();




}
async v_77771() {
const _call_back = null;
let v_77772 = this._el.closest(".container.widget_container").obj?.key;

let v_77773_1 = v_77772?.name;
v_77772?.nameCB(this.cb_v_77771);



let v_77779_1 = v_77773_1?.toString();
this._el.textContent = v_77779_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text122(text_122){
text_122.obj = new Text122(text_122);


}




class Text123 { // Line_Number: 78






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text123) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_78792 = this.v_78792?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_78792?.();




}
async v_78792() {
const _call_back = null;
let v_78793 = this._el.closest(".container.widget_container").obj?.key;

let v_78794_1 = v_78793?.project_count;
v_78793?.project_countCB(this.cb_v_78792);



let v_78800_1 = v_78794_1?.toString();
this._el.textContent = v_78800_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text123(text_123){
text_123.obj = new Text123(text_123);


}



















class ContainerLogParent129 { // Line_Number: 87
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerLogParent129) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);

















this.#key = "log_parent";
this.cb_createDynamicWidget1 = this.createDynamicWidget1?.bind(this);

}
set key(val){this.#key = val;}
get key(){return this.#key;}





async createDynamicWidget1(){
const widTemp = this._el.querySelector(".f_ContainerAllRecentActivity130");
const tempParent = widTemp.parentNode;

let v_87863 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_87872_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_87872_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_87872_1 + ".selected_category");
let v_87868_1 = await authify_?.all_recent_activity_seq(this.cb_createDynamicWidget1, v_87872_1);




if(v_87868_1){
for (let [_index, i] of v_87868_1.entries()){
let container = widTemp.content.cloneNode(true).firstElementChild;
container.key = i;
container._index = _index + 1;
container.style.display = "none";
tempParent.insertBefore(container, widTemp);}
traverseAndExecute(findByAssoRef(this._el, "f_ContainerAllRecentActivity130"));
}}


_subscribe() {




let ui_authify1_uniq_id_v_87872_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_87872_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_89878.bind(this)]);
}));


}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {




this.v_89878();
}




v_89878() {
this.createDynamicWidget1();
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

async function f_ContainerLogParent129(container_log_parent129){
container_log_parent129.obj = new ContainerLogParent129(container_log_parent129);


}


class ContainerAllRecentActivity130 { // Line_Number: 89
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerAllRecentActivity130) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = this._el._index;







appContext.register(this._el, this);

















this.#key = this._el.key;


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerAllRecentActivity130(container_all_recent_activity130){
container_all_recent_activity130.obj = new ContainerAllRecentActivity130(container_all_recent_activity130);


}


class Text131 { // Line_Number: 89






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text131) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_89886 = this.v_89886?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_89886?.();




}
async v_89886() {
const _call_back = null;

let v_89888_1 = this._el.closest("#container_all_recent_activity130").obj.key;

let v_89891_1 = v_89888_1?.action;
v_89888_1?.actionCB(this.cb_v_89886);



this._el.textContent = v_89891_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text131(text_131){
text_131.obj = new Text131(text_131);


}




class Text132 { // Line_Number: 90






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text132) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_90903 = this.v_90903?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_90903?.();




}
async v_90903() {
const _call_back = null;

let v_90905_1 = this._el.closest("#container_all_recent_activity130").obj.key;

let v_90908_1 = v_90905_1?.details;
v_90905_1?.detailsCB(this.cb_v_90903);



this._el.textContent = v_90908_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text132(text_132){
text_132.obj = new Text132(text_132);


}




class Text133 { // Line_Number: 91






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text133) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_91919 = this.v_91919?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_91919?.();




}
async v_91919() {
const _call_back = null;

let v_91921_1 = this._el.closest("#container_all_recent_activity130").obj.key;

let v_91924_1 = v_91921_1?.time;
v_91921_1?.timeCB(this.cb_v_91919);



this._el.textContent = v_91924_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text133(text_133){
text_133.obj = new Text133(text_133);


}







class ContainerInfoParent134 { // Line_Number: 97
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerInfoParent134) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);

















this.#key = "info_parent";
this.cb_createDynamicWidget1 = this.createDynamicWidget1?.bind(this);

}
set key(val){this.#key = val;}
get key(){return this.#key;}





async createDynamicWidget1(){
const widTemp = this._el.querySelector(".f_ContainerAllDashboardInfo135");
const tempParent = widTemp.parentNode;

let v_97940 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_97949_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_97949_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_97949_1 + ".selected_category");
let v_97945_1 = await authify_?.all_dashboard_info_seq(this.cb_createDynamicWidget1, v_97949_1);




if(v_97945_1){
for (let [_index, i] of v_97945_1.entries()){
let container = widTemp.content.cloneNode(true).firstElementChild;
container.key = i;
container._index = _index + 1;
container.style.display = "none";
tempParent.insertBefore(container, widTemp);}
traverseAndExecute(findByAssoRef(this._el, "f_ContainerAllDashboardInfo135"));
}}


_subscribe() {




let ui_authify1_uniq_id_v_97949_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_97949_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_98955.bind(this)]);
}));


}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {




this.v_98955();
}




v_98955() {
this.createDynamicWidget1();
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

async function f_ContainerInfoParent134(container_info_parent134){
container_info_parent134.obj = new ContainerInfoParent134(container_info_parent134);


}


class ContainerAllDashboardInfo135 { // Line_Number: 98
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerAllDashboardInfo135) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = this._el._index;







appContext.register(this._el, this);

















this.#key = this._el.key;



this.cb_v_1161148 = this.v_1161148?.bind(this);
this.cb_v_1211192 = this.v_1211192?.bind(this);

}
set key(val){this.#key = val;}
get key(){return this.#key;}









initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {


this.v_1161148?.();
this.v_1211192?.();


}


v_1161148() {
const _call_back = null;
let v_1151133 = this._el.closest(".container.widget_container").obj?.key;

let v_1151134_1 = v_1151133?.total_projects;





let v_1151140_1 = v_1151134_1==0;
v_1151133?.total_projectsCB(this.cb_v_1161148);
if(v_1151140_1){

let v_1171152_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_1171156_1 = v_1171152_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_1171156_1 + ".no_project",true);

console.log();


}
else{



}
}
v_1211192() {
const _call_back = null;
let v_1201177 = this._el.closest(".container.widget_container").obj?.key;

let v_1201178_1 = v_1201177?.total_projects;





let v_1201184_1 = v_1201178_1!=0;
v_1201177?.total_projectsCB(this.cb_v_1211192);
if(v_1201184_1){

let v_1221196_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_1221200_1 = v_1221196_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_1221200_1 + ".no_project",false);

let v_1231217 = this._el.closest(".container.widget_container").obj?.key;

let v_1231218_1 = v_1231217?.valid_tokens;




let v_1231208_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_1231212_1 = v_1231208_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_1231212_1 + ".valid_tokens",v_1231218_1);

let v_1241231 = this._el.closest(".container.widget_container").obj?.key;

let v_1241232_1 = v_1241231?.expired_tokens;




let v_1241222_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_1241226_1 = v_1241222_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_1241226_1 + ".expired_tokens",v_1241232_1);

console.log();


}
else{



}
}



















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerAllDashboardInfo135(container_all_dashboard_info135){
container_all_dashboard_info135.obj = new ContainerAllDashboardInfo135(container_all_dashboard_info135);


}


class Text136 { // Line_Number: 98






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text136) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_98963 = this.v_98963?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_98963?.();




}
async v_98963() {
const _call_back = null;

let v_98965_1 = this._el.closest("#container_all_dashboard_info135").obj.key;

let v_98968_1 = v_98965_1?.total_clients;
v_98965_1?.total_clientsCB(this.cb_v_98963);



let v_98974_1 = v_98968_1?.toString();
this._el.textContent = v_98974_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text136(text_136){
text_136.obj = new Text136(text_136);


}




class Text137 { // Line_Number: 99






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text137) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_99987 = this.v_99987?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_99987?.();




}
async v_99987() {
const _call_back = null;
let v_99988 = this._el.closest(".container.widget_container").obj?.key;

let v_99989_1 = v_99988?.total_projects;
v_99988?.total_projectsCB(this.cb_v_99987);



let v_99995_1 = v_99989_1?.toString();
this._el.textContent = v_99995_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text137(text_137){
text_137.obj = new Text137(text_137);


}




class Text138 { // Line_Number: 100






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text138) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_1001007 = this.v_1001007?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_1001007?.();




}
async v_1001007() {
const _call_back = null;
let v_1001008 = this._el.closest(".container.widget_container").obj?.key;

let v_1001009_1 = v_1001008?.expired_tokens;
v_1001008?.expired_tokensCB(this.cb_v_1001007);



let v_1001015_1 = v_1001009_1?.toString();
this._el.textContent = v_1001015_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text138(text_138){
text_138.obj = new Text138(text_138);


}




class Text139 { // Line_Number: 101






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text139) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_1011027 = this.v_1011027?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_1011027?.();




}
async v_1011027() {
const _call_back = null;
let v_1011028 = this._el.closest(".container.widget_container").obj?.key;

let v_1011029_1 = v_1011028?.valid_tokens;
v_1011028?.valid_tokensCB(this.cb_v_1011027);



let v_1011035_1 = v_1011029_1?.toString();
this._el.textContent = v_1011035_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text139(text_139){
text_139.obj = new Text139(text_139);


}


































class PageProjectInfo149 { // Line_Number: 3
#key;
#open_edit_project_form;




constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof PageProjectInfo149) {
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

















this.#open_edit_project_form = false;
this._store.registerSchema("page_project_info149." + this.__uniq_id + ".open_edit_project_form", this.#open_edit_project_form);
const get_open_edit_project_form_from_url = getValueFromUrl("page_project_info149." + this.__uniq_id + ".open_edit_project_form");
if(this._store.getState("page_project_info149." + this.__uniq_id + ".open_edit_project_form") === undefined){
const effective_value = get_open_edit_project_form_from_url !== undefined ? get_open_edit_project_form_from_url : this.#open_edit_project_form;
this._store.setState("page_project_info149." + this.__uniq_id + ".open_edit_project_form", effective_value);
}
this.#key = "project_info";
this.cb_createDynamicWidget1 = this.createDynamicWidget1?.bind(this);

}
set key(val){this.#key = val;}
get key(){return this.#key;}
set open_edit_project_form(val){this.#open_edit_project_form = val;}
get open_edit_project_form(){return this.#open_edit_project_form;}



async createDynamicWidget1(){
const widTemp = this._el.querySelector(".f_ContainerCurrentProject150");
const tempParent = widTemp.parentNode;

let v_2072072 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_2072081_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_2072081_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_2072081_1 + ".current_project_index");
let v_2072077_1 = await authify_?.current_project_seq(this.cb_createDynamicWidget1, v_2072081_1);




if(v_2072077_1){
for (let [_index, i] of v_2072077_1.entries()){
let container = widTemp.content.cloneNode(true).firstElementChild;
container.key = i;
container._index = _index + 1;
container.style.display = "none";
tempParent.insertBefore(container, widTemp);}
traverseAndExecute(findByAssoRef(this._el, "f_ContainerCurrentProject150"));
}}


_subscribe() {




let ui_authify1_uniq_id_v_2072081_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._unsubscribeFns.push(
this._store.subscribe("page_project_info149." + this.__uniq_id + ".open_edit_project_form", (data) => {
this.#open_edit_project_form = data;

this._renderQueue.enqueue(this);}));






this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_2072081_1 + ".current_project_index", (data) => {
this._renderQueue.enqueue([this.v_2082087.bind(this)]);
}));


}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {




this.v_2082087();
}




v_2082087() {
this.createDynamicWidget1();
}

















destroy() {












this._store.deleteState("page_project_info149." + this.__uniq_id + ".open_edit_project_form");
this._store.router._routes.delete("page_project_info149." + this.__uniq_id + ".open_edit_project_form");

this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_PageProjectInfo149(page_project_info149){
page_project_info149.obj = new PageProjectInfo149(page_project_info149);


}


class ContainerCurrentProject150 { // Line_Number: 208
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerCurrentProject150) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = this._el._index;







appContext.register(this._el, this);

















this.#key = this._el.key;


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerCurrentProject150(container_current_project150){
container_current_project150.obj = new ContainerCurrentProject150(container_current_project150);


}


class ButtonBack151 { // Line_Number: 209
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonBack151) {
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














this.#key = "back";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_back151." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_back151." + this.__uniq_id + ".pressed", this.#pressed);
const button_back151_pressed_url_value = getValueFromUrl("button_back151." + this.__uniq_id + ".pressed");
if(this._store.getState("button_back151." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_back151_pressed_url_value !== undefined ? button_back151_pressed_url_value : this.#pressed;
this._store.setState("button_back151." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_back151." + this.__uniq_id + ".pressed", true);

let v_5755316_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_5755320_1 = v_5755316_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5755320_1 + ".selected_category","client_overview");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_back151." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_back151." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_back151." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonBack151(button_back151){
button_back151.obj = new ButtonBack151(button_back151);


}






class ButtonEditProject153 { // Line_Number: 211
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonEditProject153) {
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














this.#key = "edit_project";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_edit_project153." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_edit_project153." + this.__uniq_id + ".pressed", this.#pressed);
const button_edit_project153_pressed_url_value = getValueFromUrl("button_edit_project153." + this.__uniq_id + ".pressed");
if(this._store.getState("button_edit_project153." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_edit_project153_pressed_url_value !== undefined ? button_edit_project153_pressed_url_value : this.#pressed;
this._store.setState("button_edit_project153." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_edit_project153." + this.__uniq_id + ".pressed", true);

console.log("Triggered");


let page_project_info149_uniq_id_v_4784453_1 = this._el.closest("#page_project_info149").__uniq_id;
this._store.setState("page_project_info149." + page_project_info149_uniq_id_v_4784453_1 + ".open_edit_project_form",true);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_edit_project153." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_edit_project153." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_edit_project153." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonEditProject153(button_edit_project153){
button_edit_project153.obj = new ButtonEditProject153(button_edit_project153);


}






class ButtonDeleteProject155 { // Line_Number: 213
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonDeleteProject155) {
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














this.#key = "delete_project";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_delete_project155." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_delete_project155." + this.__uniq_id + ".pressed", this.#pressed);
const button_delete_project155_pressed_url_value = getValueFromUrl("button_delete_project155." + this.__uniq_id + ".pressed");
if(this._store.getState("button_delete_project155." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_delete_project155_pressed_url_value !== undefined ? button_delete_project155_pressed_url_value : this.#pressed;
this._store.setState("button_delete_project155." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





async _onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_delete_project155." + this.__uniq_id + ".pressed", true);

console.log("aaaaaaaa");
let v_5685254 = this._el.closest(".ui.authify.widget_container").obj?.key;
let v_5695262 = this._el.closest(".container.widget_container").obj?.key;

let v_5695263_1 = v_5695262?.project_id;




let v_5695259_1 = await authify_?.delete_project(_call_back, v_5695263_1);





let ui_authify1_uniq_id_v_5705274_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_5705274_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_5705274_1 + ".current_client_index");

let ui_authify1_uniq_id_v_5705268_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5705268_1 + ".current_client_index",v_5705274_1);



let ui_authify1_uniq_id_v_5715278_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5715278_1 + ".selected_category","client_overview");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_delete_project155." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_delete_project155." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_delete_project155." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonDeleteProject155(button_delete_project155){
button_delete_project155.obj = new ButtonDeleteProject155(button_delete_project155);


}






class Text157 { // Line_Number: 214






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text157) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2142147 = this.v_2142147?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2142147?.();




}
async v_2142147() {
const _call_back = null;
let v_2142148 = this._el.closest(".container.widget_container").obj?.key;

let v_2142149_1 = v_2142148?.name;
v_2142148?.nameCB(this.cb_v_2142147);



this._el.textContent = v_2142149_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text157(text_157){
text_157.obj = new Text157(text_157);


}




class Text158 { // Line_Number: 215






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text158) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2152160 = this.v_2152160?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2152160?.();




}
async v_2152160() {
const _call_back = null;
let v_2152161 = this._el.closest(".container.widget_container").obj?.key;

let v_2152162_1 = v_2152161?.description;
v_2152161?.descriptionCB(this.cb_v_2152160);



this._el.textContent = v_2152162_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text158(text_158){
text_158.obj = new Text158(text_158);


}




class Text159 { // Line_Number: 217






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text159) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);





















this.cb_v_2182180 = this.v_2182180?.bind(this);
this.cb_v_2202201 = this.v_2202201?.bind(this);

}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {


this.v_2182180?.();
this.v_2202201?.();


}


v_2182180() {
const _call_back = null;
let v_2172175 = this._el.closest(".container.widget_container").obj?.key;

let v_2172176_1 = v_2172175?.is_valid;




v_2172175?.is_validCB(this.cb_v_2182180);
if(v_2172176_1){



this._el.textContent = "Valid";
}
else{

this._el.classList.contains("condition_text_3_v_2182180") ? this._el.classList.remove("condition_text_3_v_2182180") : null;

}
}
v_2202201() {
const _call_back = null;
let v_2192194 = this._el.closest(".container.widget_container").obj?.key;

let v_2192195_1 = v_2192194?.is_valid;




let v_2192192_1 = !(v_2192195_1);
v_2192194?.is_validCB(this.cb_v_2202201);
if(v_2192192_1){



this._el.textContent = "Expired";
}
else{

this._el.classList.contains("condition_text_3_v_2202201") ? this._el.classList.remove("condition_text_3_v_2202201") : null;

}
}



















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text159(text_159){
text_159.obj = new Text159(text_159);


}



















class BoxAccessToken165 { // Line_Number: 228
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof BoxAccessToken165) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);

















this.#key = "access_token";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_BoxAccessToken165(box_access_token165){
box_access_token165.obj = new BoxAccessToken165(box_access_token165);


}


class Text166 { // Line_Number: 227






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text166) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2272278 = this.v_2272278?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2272278?.();




}
async v_2272278() {
const _call_back = null;
let v_2272279 = this._el.closest(".container.widget_container").obj?.key;

let v_2272280_1 = v_2272279?.access_token;
v_2272279?.access_tokenCB(this.cb_v_2272278);



this._el.textContent = v_2272280_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text166(text_166){
text_166.obj = new Text166(text_166);


}




class IconCopyAccessToken167 { // Line_Number: 229
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof IconCopyAccessToken167) {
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














this.#key = "copy_access_token";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("icon_copy_access_token167." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("icon_copy_access_token167." + this.__uniq_id + ".pressed", this.#pressed);
const icon_copy_access_token167_pressed_url_value = getValueFromUrl("icon_copy_access_token167." + this.__uniq_id + ".pressed");
if(this._store.getState("icon_copy_access_token167." + this.__uniq_id + ".pressed") === undefined){
const effective_value = icon_copy_access_token167_pressed_url_value !== undefined ? icon_copy_access_token167_pressed_url_value : this.#pressed;
this._store.setState("icon_copy_access_token167." + this.__uniq_id + ".pressed", effective_value);
}






this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("icon_copy_access_token167." + this.__uniq_id + ".pressed", true);
let v_2312306 = this._el.closest(".container.widget_container").obj?.key;

let v_2312307_1 = v_2312306?.access_token;




let v_2312305_1 = writeClipboard_(v_2312307_1);

console.log("aacka");
appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("icon_copy_access_token167." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("icon_copy_access_token167." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("icon_copy_access_token167." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_IconCopyAccessToken167(icon_copy_access_token167){
icon_copy_access_token167.obj = new IconCopyAccessToken167(icon_copy_access_token167);


}





class BoxRefreshToken168 { // Line_Number: 235
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof BoxRefreshToken168) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);

















this.#key = "refresh_token";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_BoxRefreshToken168(box_refresh_token168){
box_refresh_token168.obj = new BoxRefreshToken168(box_refresh_token168);


}


class Text169 { // Line_Number: 234






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text169) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2342336 = this.v_2342336?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2342336?.();




}
async v_2342336() {
const _call_back = null;
let v_2342337 = this._el.closest(".container.widget_container").obj?.key;

let v_2342338_1 = v_2342337?.refresh_token;
v_2342337?.refresh_tokenCB(this.cb_v_2342336);



this._el.textContent = v_2342338_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text169(text_169){
text_169.obj = new Text169(text_169);


}




class IconCopyRefreshToken170 { // Line_Number: 236
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof IconCopyRefreshToken170) {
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














this.#key = "copy_refresh_token";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("icon_copy_refresh_token170." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("icon_copy_refresh_token170." + this.__uniq_id + ".pressed", this.#pressed);
const icon_copy_refresh_token170_pressed_url_value = getValueFromUrl("icon_copy_refresh_token170." + this.__uniq_id + ".pressed");
if(this._store.getState("icon_copy_refresh_token170." + this.__uniq_id + ".pressed") === undefined){
const effective_value = icon_copy_refresh_token170_pressed_url_value !== undefined ? icon_copy_refresh_token170_pressed_url_value : this.#pressed;
this._store.setState("icon_copy_refresh_token170." + this.__uniq_id + ".pressed", effective_value);
}






this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("icon_copy_refresh_token170." + this.__uniq_id + ".pressed", true);
let v_2382364 = this._el.closest(".container.widget_container").obj?.key;

let v_2382365_1 = v_2382364?.refresh_token;




let v_2382363_1 = writeClipboard_(v_2382365_1);
appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("icon_copy_refresh_token170." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("icon_copy_refresh_token170." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("icon_copy_refresh_token170." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_IconCopyRefreshToken170(icon_copy_refresh_token170){
icon_copy_refresh_token170.obj = new IconCopyRefreshToken170(icon_copy_refresh_token170);


}





class BoxCreatedDate171 { // Line_Number: 239
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof BoxCreatedDate171) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);

















this.#key = "created_date";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_BoxCreatedDate171(box_created_date171){
box_created_date171.obj = new BoxCreatedDate171(box_created_date171);


}


class Text172 { // Line_Number: 239






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text172) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2392389 = this.v_2392389?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2392389?.();




}
async v_2392389() {
const _call_back = null;
let v_2392390 = this._el.closest(".container.widget_container").obj?.key;

let v_2392391_1 = v_2392390?.created_time;
v_2392390?.created_timeCB(this.cb_v_2392389);



this._el.textContent = v_2392391_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text172(text_172){
text_172.obj = new Text172(text_172);


}
















class Text178 { // Line_Number: 242






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text178) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2422443 = this.v_2422443?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2422443?.();




}
async v_2422443() {
const _call_back = null;
let v_2422444 = this._el.closest(".container.widget_container").obj?.key;

let v_2422445_1 = v_2422444?.scopes;
v_2422444?.scopesCB(this.cb_v_2422443);



this._el.textContent = v_2422445_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text178(text_178){
text_178.obj = new Text178(text_178);


}





class Form179 { // Line_Number: 243

#tick_enabled;




constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Form179) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);
















let v_6486128 = this._el.closest(".container.widget_container").obj?.key;

let v_6486129_1 = v_6486128?.auto_regeneration;




this.#tick_enabled = v_6486129_1;
this._store.registerSchema("form_179." + this.__uniq_id + ".tick_enabled", this.#tick_enabled);
const get_tick_enabled_from_url = getValueFromUrl("form_179." + this.__uniq_id + ".tick_enabled");
if(this._store.getState("form_179." + this.__uniq_id + ".tick_enabled") === undefined){
const effective_value = get_tick_enabled_from_url !== undefined ? get_tick_enabled_from_url : this.#tick_enabled;
this._store.setState("form_179." + this.__uniq_id + ".tick_enabled", effective_value);
}



}


set tick_enabled(val){this.#tick_enabled = val;}
get tick_enabled(){return this.#tick_enabled;}






_subscribe() {


let page_project_info149_uniq_id_v_6496139_1 = this._el.closest("#page_project_info149").__uniq_id;


this._unsubscribeFns.push(
this._store.subscribe("form_179." + this.__uniq_id + ".tick_enabled", (data) => {
this.#tick_enabled = data;

this._renderQueue.enqueue(this);}));

this._unsubscribeFns.push(
this._store.subscribe("page_project_info149." + page_project_info149_uniq_id_v_6496139_1 + ".open_edit_project_form", (data) => {
this._renderQueue.enqueue([this.v_6496136.bind(this)]);

}));







}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_6496136?.();


}


v_6496136() {
const _call_back = null;

let page_project_info149_uniq_id_v_6496139_1 = this._el.closest("#page_project_info149").__uniq_id;
let v_6496139_1 = appContext.store.getState("page_project_info149." + page_project_info149_uniq_id_v_6496139_1 + ".open_edit_project_form");

if(v_6496139_1){



}
else{



}
}



















destroy() {












this._store.deleteState("form_179." + this.__uniq_id + ".tick_enabled");
this._store.router._routes.delete("form_179." + this.__uniq_id + ".tick_enabled");

this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Form179(form_179){
form_179.obj = new Form179(form_179);


}





class TextField181 { // Line_Number: 655






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof TextField181) {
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


let page_project_info149_uniq_id_v_6556163_1 = this._el.closest("#page_project_info149").__uniq_id;

let page_project_info149_uniq_id_v_6576185_1 = this._el.closest("#page_project_info149").__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("page_project_info149." + page_project_info149_uniq_id_v_6556163_1 + ".open_edit_project_form", (data) => {
this._renderQueue.enqueue([this.v_6566167.bind(this), this.v_6586191.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("page_project_info149." + page_project_info149_uniq_id_v_6576185_1 + ".open_edit_project_form", (data) => {
this._renderQueue.enqueue([this.v_6566167.bind(this), this.v_6586191.bind(this)]);

}));







}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_6566167?.();
this.v_6586191?.();


}


v_6566167() {
const _call_back = null;

let page_project_info149_uniq_id_v_6556163_1 = this._el.closest("#page_project_info149").__uniq_id;
let v_6556163_1 = appContext.store.getState("page_project_info149." + page_project_info149_uniq_id_v_6556163_1 + ".open_edit_project_form");

if(v_6556163_1){


let v_6566170 = this._el.closest(".container.widget_container").obj?.key;

let v_6566171_1 = v_6566170?.name;




this._el.value = v_6566171_1;
}
else{

this._el.classList.contains("condition_text_field_1_v_6566167") ? this._el.classList.remove("condition_text_field_1_v_6566167") : null;

}
}
v_6586191() {
const _call_back = null;

let page_project_info149_uniq_id_v_6576185_1 = this._el.closest("#page_project_info149").__uniq_id;
let v_6576185_1 = appContext.store.getState("page_project_info149." + page_project_info149_uniq_id_v_6576185_1 + ".open_edit_project_form");
let v_6576182_1 = !(v_6576185_1);

if(v_6576182_1){



this._el.value = "";
}
else{

this._el.classList.contains("condition_text_field_1_v_6586191") ? this._el.classList.remove("condition_text_field_1_v_6586191") : null;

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

async function f_TextField181(text_field_181){
text_field_181.obj = new TextField181(text_field_181);


}







class TextArea183 { // Line_Number: 661






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof TextArea183) {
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


let page_project_info149_uniq_id_v_6616230_1 = this._el.closest("#page_project_info149").__uniq_id;

let page_project_info149_uniq_id_v_6636252_1 = this._el.closest("#page_project_info149").__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("page_project_info149." + page_project_info149_uniq_id_v_6616230_1 + ".open_edit_project_form", (data) => {
this._renderQueue.enqueue([this.v_6626234.bind(this), this.v_6646258.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("page_project_info149." + page_project_info149_uniq_id_v_6636252_1 + ".open_edit_project_form", (data) => {
this._renderQueue.enqueue([this.v_6626234.bind(this), this.v_6646258.bind(this)]);

}));







}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_6626234?.();
this.v_6646258?.();


}


v_6626234() {
const _call_back = null;

let page_project_info149_uniq_id_v_6616230_1 = this._el.closest("#page_project_info149").__uniq_id;
let v_6616230_1 = appContext.store.getState("page_project_info149." + page_project_info149_uniq_id_v_6616230_1 + ".open_edit_project_form");

if(v_6616230_1){


let v_6626237 = this._el.closest(".container.widget_container").obj?.key;

let v_6626238_1 = v_6626237?.description;




this._el.value = v_6626238_1;
}
else{

this._el.classList.contains("condition_text_area_1_v_6626234") ? this._el.classList.remove("condition_text_area_1_v_6626234") : null;

}
}
v_6646258() {
const _call_back = null;

let page_project_info149_uniq_id_v_6636252_1 = this._el.closest("#page_project_info149").__uniq_id;
let v_6636252_1 = appContext.store.getState("page_project_info149." + page_project_info149_uniq_id_v_6636252_1 + ".open_edit_project_form");
let v_6636249_1 = !(v_6636252_1);

if(v_6636249_1){



this._el.value = "";
}
else{

this._el.classList.contains("condition_text_area_1_v_6646258") ? this._el.classList.remove("condition_text_area_1_v_6646258") : null;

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

async function f_TextArea183(text_area_183){
text_area_183.obj = new TextArea183(text_area_183);


}







class TextField185 { // Line_Number: 667






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof TextField185) {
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


let page_project_info149_uniq_id_v_6676297_1 = this._el.closest("#page_project_info149").__uniq_id;

let page_project_info149_uniq_id_v_6696319_1 = this._el.closest("#page_project_info149").__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("page_project_info149." + page_project_info149_uniq_id_v_6676297_1 + ".open_edit_project_form", (data) => {
this._renderQueue.enqueue([this.v_6686301.bind(this), this.v_6706325.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("page_project_info149." + page_project_info149_uniq_id_v_6696319_1 + ".open_edit_project_form", (data) => {
this._renderQueue.enqueue([this.v_6686301.bind(this), this.v_6706325.bind(this)]);

}));







}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_6686301?.();
this.v_6706325?.();


}


v_6686301() {
const _call_back = null;

let page_project_info149_uniq_id_v_6676297_1 = this._el.closest("#page_project_info149").__uniq_id;
let v_6676297_1 = appContext.store.getState("page_project_info149." + page_project_info149_uniq_id_v_6676297_1 + ".open_edit_project_form");

if(v_6676297_1){


let v_6686304 = this._el.closest(".container.widget_container").obj?.key;

let v_6686305_1 = v_6686304?.scopes;




this._el.value = v_6686305_1;
}
else{

this._el.classList.contains("condition_text_field_2_v_6686301") ? this._el.classList.remove("condition_text_field_2_v_6686301") : null;

}
}
v_6706325() {
const _call_back = null;

let page_project_info149_uniq_id_v_6696319_1 = this._el.closest("#page_project_info149").__uniq_id;
let v_6696319_1 = appContext.store.getState("page_project_info149." + page_project_info149_uniq_id_v_6696319_1 + ".open_edit_project_form");
let v_6696316_1 = !(v_6696319_1);

if(v_6696316_1){



this._el.value = "";
}
else{

this._el.classList.contains("condition_text_field_2_v_6706325") ? this._el.classList.remove("condition_text_field_2_v_6706325") : null;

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

async function f_TextField185(text_field_185){
text_field_185.obj = new TextField185(text_field_185);


}







class ButtonEditProject187 { // Line_Number: 672
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonEditProject187) {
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














this.#key = "edit_project";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_edit_project187." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_edit_project187." + this.__uniq_id + ".pressed", this.#pressed);
const button_edit_project187_pressed_url_value = getValueFromUrl("button_edit_project187." + this.__uniq_id + ".pressed");
if(this._store.getState("button_edit_project187." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_edit_project187_pressed_url_value !== undefined ? button_edit_project187_pressed_url_value : this.#pressed;
this._store.setState("button_edit_project187." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





async _onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_edit_project187." + this.__uniq_id + ".pressed", true);


let page_project_info149_uniq_id_v_4824496_1 = this._el.closest("#page_project_info149").__uniq_id;
this._store.setState("page_project_info149." + page_project_info149_uniq_id_v_4824496_1 + ".open_edit_project_form",false);


let v_4914599_1_parent_selector_ident = this._el.closest("#form_179") || this._el.querySelector("#form_179")
let v_4914599_1 = v_4914599_1_parent_selector_ident ? findNearestMatchesPerBranch(v_4914599_1_parent_selector_ident, "#text_field_185")[0] : null;
if(!v_4914599_1) return;
let v_4914603_1 = v_4914599_1?.["value"];

let ui_authify1_uniq_id_v_4914590_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_4914590_1 + ".current_project_scope",v_4914603_1);

let v_4924607 = this._el.closest(".ui.authify.widget_container").obj?.key;

let v_4934619_1_parent_selector_ident = this._el.closest("#form_179") || this._el.querySelector("#form_179")
let v_4934619_1 = v_4934619_1_parent_selector_ident ? findNearestMatchesPerBranch(v_4934619_1_parent_selector_ident, "#text_field_181")[0] : null;
if(!v_4934619_1) return;
let v_4934623_1 = v_4934619_1?.["value"];

let v_4944633_1_parent_selector_ident = this._el.closest("#form_179") || this._el.querySelector("#form_179")
let v_4944633_1 = v_4944633_1_parent_selector_ident ? findNearestMatchesPerBranch(v_4944633_1_parent_selector_ident, "#text_area_183")[0] : null;
if(!v_4944633_1) return;
let v_4944637_1 = v_4944633_1?.["value"];

let form_179_uniq_id_v_4954643_1 = this._el.closest("#form_179").__uniq_id;
let v_4954643_1 = appContext.store.getState("form_179." + form_179_uniq_id_v_4954643_1 + ".tick_enabled");

let ui_authify1_uniq_id_v_4964649_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_4964649_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_4964649_1 + ".current_project_index");

let v_4974658_1_parent_selector_ident = this._el.closest("#form_179") || this._el.querySelector("#form_179")
let v_4974658_1 = v_4974658_1_parent_selector_ident ? findNearestMatchesPerBranch(v_4974658_1_parent_selector_ident, "#text_field_185")[0] : null;
if(!v_4974658_1) return;
let v_4974662_1 = v_4974658_1?.["value"];
let v_4934612_1 = await authify_?.edit_project(_call_back, v_4934623_1, v_4944637_1, v_4954643_1, v_4964649_1, v_4974662_1);




appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_edit_project187." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_edit_project187." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_edit_project187." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonEditProject187(button_edit_project187){
button_edit_project187.obj = new ButtonEditProject187(button_edit_project187);


}






class Button189 { // Line_Number: 673




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Button189) {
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
this._store.subscribe("button_189." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_189." + this.__uniq_id + ".pressed", this.#pressed);
const button_189_pressed_url_value = getValueFromUrl("button_189." + this.__uniq_id + ".pressed");
if(this._store.getState("button_189." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_189_pressed_url_value !== undefined ? button_189_pressed_url_value : this.#pressed;
this._store.setState("button_189." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_189." + this.__uniq_id + ".pressed", true);


let page_project_info149_uniq_id_v_4824496_2 = this._el.closest("#page_project_info149").__uniq_id;
this._store.setState("page_project_info149." + page_project_info149_uniq_id_v_4824496_2 + ".open_edit_project_form",false);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_189." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_189." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_189." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Button189(button_189){
button_189.obj = new Button189(button_189);


}






class Image191 { // Line_Number: 674




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Image191) {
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
this._store.subscribe("image_191." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("image_191." + this.__uniq_id + ".pressed", this.#pressed);
const image_191_pressed_url_value = getValueFromUrl("image_191." + this.__uniq_id + ".pressed");
if(this._store.getState("image_191." + this.__uniq_id + ".pressed") === undefined){
const effective_value = image_191_pressed_url_value !== undefined ? image_191_pressed_url_value : this.#pressed;
this._store.setState("image_191." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("image_191." + this.__uniq_id + ".pressed", true);

let form_179_uniq_id_v_4874547_1 = this._el.closest("#form_179").__uniq_id;
let v_4874547_1 = appContext.store.getState("form_179." + form_179_uniq_id_v_4874547_1 + ".tick_enabled");
let v_4874544_1 = !(v_4874547_1);

let form_179_uniq_id_v_4874539_1 = this._el.closest("#form_179").__uniq_id;
this._store.setState("form_179." + form_179_uniq_id_v_4874539_1 + ".tick_enabled",v_4874544_1);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("image_191." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("image_191." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("image_191." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Image191(image_191){
image_191.obj = new Image191(image_191);


}




class Image192 { // Line_Number: 675




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Image192) {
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
this._store.subscribe("image_192." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("image_192." + this.__uniq_id + ".pressed", this.#pressed);
const image_192_pressed_url_value = getValueFromUrl("image_192." + this.__uniq_id + ".pressed");
if(this._store.getState("image_192." + this.__uniq_id + ".pressed") === undefined){
const effective_value = image_192_pressed_url_value !== undefined ? image_192_pressed_url_value : this.#pressed;
this._store.setState("image_192." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("image_192." + this.__uniq_id + ".pressed", true);

let form_179_uniq_id_v_4874547_2 = this._el.closest("#form_179").__uniq_id;
let v_4874547_2 = appContext.store.getState("form_179." + form_179_uniq_id_v_4874547_2 + ".tick_enabled");
let v_4874544_2 = !(v_4874547_2);

let form_179_uniq_id_v_4874539_2 = this._el.closest("#form_179").__uniq_id;
this._store.setState("form_179." + form_179_uniq_id_v_4874539_2 + ".tick_enabled",v_4874544_2);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("image_192." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("image_192." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("image_192." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Image192(image_192){
image_192.obj = new Image192(image_192);


}







class PageTrash193 { // Line_Number: 3
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof PageTrash193) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 6;







appContext.register(this._el, this);

















this.#key = "trash";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_PageTrash193(page_trash193){
page_trash193.obj = new PageTrash193(page_trash193);


}








class ButtonClearAll196 { // Line_Number: 249
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonClearAll196) {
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














this.#key = "clear_all";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_clear_all196." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_clear_all196." + this.__uniq_id + ".pressed", this.#pressed);
const button_clear_all196_pressed_url_value = getValueFromUrl("button_clear_all196." + this.__uniq_id + ".pressed");
if(this._store.getState("button_clear_all196." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_clear_all196_pressed_url_value !== undefined ? button_clear_all196_pressed_url_value : this.#pressed;
this._store.setState("button_clear_all196." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





async _onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_clear_all196." + this.__uniq_id + ".pressed", true);
let v_2512510 = this._el.closest(".ui.authify.widget_container").obj?.key;

let v_2522515_1 = await authify_?.clear_all(_call_back, 1);





let v_2532522_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_2532526_1 = v_2532522_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_2532526_1 + ".selected_category","trash");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_clear_all196." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_clear_all196." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_clear_all196." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonClearAll196(button_clear_all196){
button_clear_all196.obj = new ButtonClearAll196(button_clear_all196);


}






class ContainerAllDeletedClientsParent198 { // Line_Number: 257
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerAllDeletedClientsParent198) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);

















this.#key = "all_deleted_clients_parent";
this.cb_createDynamicWidget1 = this.createDynamicWidget1?.bind(this);

}
set key(val){this.#key = val;}
get key(){return this.#key;}





async createDynamicWidget1(){
const widTemp = this._el.querySelector(".f_ContainerAllDeletedClients199");
const tempParent = widTemp.parentNode;

let v_2572543 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_2572552_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_2572552_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_2572552_1 + ".selected_category");
let v_2572548_1 = await authify_?.all_deleted_clients_seq(this.cb_createDynamicWidget1, v_2572552_1);




if(v_2572548_1){
for (let [_index, i] of v_2572548_1.entries()){
let container = widTemp.content.cloneNode(true).firstElementChild;
container.key = i;
container._index = _index + 1;
container.style.display = "none";
tempParent.insertBefore(container, widTemp);}
traverseAndExecute(findByAssoRef(this._el, "f_ContainerAllDeletedClients199"));
}}


_subscribe() {




let ui_authify1_uniq_id_v_2572552_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_2572552_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_2582558.bind(this)]);
}));


}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {




this.v_2582558();
}




v_2582558() {
this.createDynamicWidget1();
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

async function f_ContainerAllDeletedClientsParent198(container_all_deleted_clients_parent198){
container_all_deleted_clients_parent198.obj = new ContainerAllDeletedClientsParent198(container_all_deleted_clients_parent198);


}


class ContainerAllDeletedClients199 { // Line_Number: 258
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerAllDeletedClients199) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = this._el._index;







appContext.register(this._el, this);

















this.#key = this._el.key;


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerAllDeletedClients199(container_all_deleted_clients199){
container_all_deleted_clients199.obj = new ContainerAllDeletedClients199(container_all_deleted_clients199);


}





class Text201 { // Line_Number: 259






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text201) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2592577 = this.v_2592577?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2592577?.();




}
async v_2592577() {
const _call_back = null;
let v_2592578 = this._el.closest(".container.widget_container").obj?.key;

let v_2592579_1 = v_2592578?.name;
v_2592578?.nameCB(this.cb_v_2592577);



let v_2592585_1 = v_2592579_1?.toString();
this._el.textContent = v_2592585_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text201(text_201){
text_201.obj = new Text201(text_201);


}




class Text202 { // Line_Number: 260






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text202) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2602597 = this.v_2602597?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2602597?.();




}
async v_2602597() {
const _call_back = null;
let v_2602598 = this._el.closest(".container.widget_container").obj?.key;

let v_2602599_1 = v_2602598?.id;
v_2602598?.idCB(this.cb_v_2602597);



let v_2602605_1 = v_2602599_1?.toString();
this._el.textContent = v_2602605_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text202(text_202){
text_202.obj = new Text202(text_202);


}




class Text203 { // Line_Number: 261






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text203) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2612617 = this.v_2612617?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2612617?.();




}
async v_2612617() {
const _call_back = null;
let v_2612618 = this._el.closest(".container.widget_container").obj?.key;

let v_2612619_1 = v_2612618?.client_id;
v_2612618?.client_idCB(this.cb_v_2612617);



this._el.textContent = v_2612619_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text203(text_203){
text_203.obj = new Text203(text_203);


}







class Text205 { // Line_Number: 263






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text205) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2632640 = this.v_2632640?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2632640?.();




}
async v_2632640() {
const _call_back = null;
let v_2632641 = this._el.closest(".container.widget_container").obj?.key;

let v_2632642_1 = v_2632641?.deleted_date;
v_2632641?.deleted_dateCB(this.cb_v_2632640);



this._el.textContent = v_2632642_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text205(text_205){
text_205.obj = new Text205(text_205);


}




class ButtonRestoreBtn206 { // Line_Number: 265
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonRestoreBtn206) {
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














this.#key = "restore_btn";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_restore_btn206." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_restore_btn206." + this.__uniq_id + ".pressed", this.#pressed);
const button_restore_btn206_pressed_url_value = getValueFromUrl("button_restore_btn206." + this.__uniq_id + ".pressed");
if(this._store.getState("button_restore_btn206." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_restore_btn206_pressed_url_value !== undefined ? button_restore_btn206_pressed_url_value : this.#pressed;
this._store.setState("button_restore_btn206." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





async _onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_restore_btn206." + this.__uniq_id + ".pressed", true);

let v_5565179_1 = this._el.closest("#container_all_deleted_clients199").obj.key;
console.log(v_5565179_1);

let v_5575185_1 = this._el.closest("#container_all_deleted_clients199").obj.key;

let v_5585196_1 = this._el.closest("#container_all_deleted_clients199").obj.key;

let v_5585199_1 = v_5585196_1?.id;




let v_5585192_1 = await v_5575185_1?.restore_client(_call_back, v_5585199_1);





let v_5595208_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_5595212_1 = v_5595208_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5595212_1 + ".selected_category","trash");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_restore_btn206." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_restore_btn206." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_restore_btn206." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonRestoreBtn206(button_restore_btn206){
button_restore_btn206.obj = new ButtonRestoreBtn206(button_restore_btn206);


}






class ButtonDeleteBtn208 { // Line_Number: 267
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonDeleteBtn208) {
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














this.#key = "delete_btn";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_delete_btn208." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_delete_btn208." + this.__uniq_id + ".pressed", this.#pressed);
const button_delete_btn208_pressed_url_value = getValueFromUrl("button_delete_btn208." + this.__uniq_id + ".pressed");
if(this._store.getState("button_delete_btn208." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_delete_btn208_pressed_url_value !== undefined ? button_delete_btn208_pressed_url_value : this.#pressed;
this._store.setState("button_delete_btn208." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





async _onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_delete_btn208." + this.__uniq_id + ".pressed", true);

let v_5505104_1 = this._el.closest("#container_all_deleted_clients199").obj.key;

let v_5515115_1 = this._el.closest("#container_all_deleted_clients199").obj.key;

let v_5515118_1 = v_5515115_1?.id;




let v_5515111_1 = await v_5505104_1?.delete_client(_call_back, v_5515118_1);





let v_5525128_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_5525132_1 = v_5525128_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5525132_1 + ".selected_category","trash");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_delete_btn208." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_delete_btn208." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_delete_btn208." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonDeleteBtn208(button_delete_btn208){
button_delete_btn208.obj = new ButtonDeleteBtn208(button_delete_btn208);


}











class ContainerAllDeletedProjectsParent211 { // Line_Number: 272
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerAllDeletedProjectsParent211) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);

















this.#key = "all_deleted_projects_parent";
this.cb_createDynamicWidget1 = this.createDynamicWidget1?.bind(this);

}
set key(val){this.#key = val;}
get key(){return this.#key;}





async createDynamicWidget1(){
const widTemp = this._el.querySelector(".f_ContainerAllDeletedProjects212");
const tempParent = widTemp.parentNode;

let v_2722702 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_2722711_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_2722711_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_2722711_1 + ".selected_category");
let v_2722707_1 = await authify_?.all_deleted_projects_seq(this.cb_createDynamicWidget1, v_2722711_1);




if(v_2722707_1){
for (let [_index, i] of v_2722707_1.entries()){
let container = widTemp.content.cloneNode(true).firstElementChild;
container.key = i;
container._index = _index + 1;
container.style.display = "none";
tempParent.insertBefore(container, widTemp);}
traverseAndExecute(findByAssoRef(this._el, "f_ContainerAllDeletedProjects212"));
}}


_subscribe() {




let ui_authify1_uniq_id_v_2722711_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_2722711_1 + ".selected_category", (data) => {
this._renderQueue.enqueue([this.v_2732717.bind(this)]);
}));


}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {




this.v_2732717();
}




v_2732717() {
this.createDynamicWidget1();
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

async function f_ContainerAllDeletedProjectsParent211(container_all_deleted_projects_parent211){
container_all_deleted_projects_parent211.obj = new ContainerAllDeletedProjectsParent211(container_all_deleted_projects_parent211);


}


class ContainerAllDeletedProjects212 { // Line_Number: 273
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerAllDeletedProjects212) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = this._el._index;







appContext.register(this._el, this);

















this.#key = this._el.key;


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerAllDeletedProjects212(container_all_deleted_projects212){
container_all_deleted_projects212.obj = new ContainerAllDeletedProjects212(container_all_deleted_projects212);


}





class Text214 { // Line_Number: 274






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text214) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2742736 = this.v_2742736?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2742736?.();




}
async v_2742736() {
const _call_back = null;
let v_2742737 = this._el.closest(".container.widget_container").obj?.key;

let v_2742738_1 = v_2742737?.name;
v_2742737?.nameCB(this.cb_v_2742736);



let v_2742744_1 = v_2742738_1?.toString();
this._el.textContent = v_2742744_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text214(text_214){
text_214.obj = new Text214(text_214);


}




class Text215 { // Line_Number: 275






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text215) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2752756 = this.v_2752756?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2752756?.();




}
async v_2752756() {
const _call_back = null;
let v_2752757 = this._el.closest(".container.widget_container").obj?.key;

let v_2752758_1 = v_2752757?.id;
v_2752757?.idCB(this.cb_v_2752756);



let v_2752764_1 = v_2752758_1?.toString();
this._el.textContent = v_2752764_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text215(text_215){
text_215.obj = new Text215(text_215);


}




class Text216 { // Line_Number: 276






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text216) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2762776 = this.v_2762776?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2762776?.();




}
async v_2762776() {
const _call_back = null;
let v_2762777 = this._el.closest(".container.widget_container").obj?.key;

let v_2762778_1 = v_2762777?.description;
v_2762777?.descriptionCB(this.cb_v_2762776);



this._el.textContent = v_2762778_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text216(text_216){
text_216.obj = new Text216(text_216);


}







class Text218 { // Line_Number: 278






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text218) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2782799 = this.v_2782799?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2782799?.();




}
async v_2782799() {
const _call_back = null;
let v_2782800 = this._el.closest(".container.widget_container").obj?.key;

let v_2782801_1 = v_2782800?.deleted_date;
v_2782800?.deleted_dateCB(this.cb_v_2782799);



this._el.textContent = v_2782801_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text218(text_218){
text_218.obj = new Text218(text_218);


}




class ButtonRestoreBtn219 { // Line_Number: 280
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonRestoreBtn219) {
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














this.#key = "restore_btn";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_restore_btn219." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_restore_btn219." + this.__uniq_id + ".pressed", this.#pressed);
const button_restore_btn219_pressed_url_value = getValueFromUrl("button_restore_btn219." + this.__uniq_id + ".pressed");
if(this._store.getState("button_restore_btn219." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_restore_btn219_pressed_url_value !== undefined ? button_restore_btn219_pressed_url_value : this.#pressed;
this._store.setState("button_restore_btn219." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





async _onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_restore_btn219." + this.__uniq_id + ".pressed", true);

let v_5885480_1 = this._el.closest("#container_all_deleted_projects212").obj.key;

let v_5895491_1 = this._el.closest("#container_all_deleted_projects212").obj.key;

let v_5895494_1 = v_5895491_1?.id;





let v_5905501_1 = this._el.closest("#container_all_deleted_projects212").obj.key;

let v_5905504_1 = v_5905501_1?.project_id;




let v_5895487_1 = await v_5885480_1?.restore_project(_call_back, v_5895494_1, v_5905504_1);





let v_5915514_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_5915518_1 = v_5915514_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5915518_1 + ".selected_category","trash");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_restore_btn219." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_restore_btn219." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_restore_btn219." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonRestoreBtn219(button_restore_btn219){
button_restore_btn219.obj = new ButtonRestoreBtn219(button_restore_btn219);


}






class ButtonDeleteBtn221 { // Line_Number: 282
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonDeleteBtn221) {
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














this.#key = "delete_btn";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_delete_btn221." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_delete_btn221." + this.__uniq_id + ".pressed", this.#pressed);
const button_delete_btn221_pressed_url_value = getValueFromUrl("button_delete_btn221." + this.__uniq_id + ".pressed");
if(this._store.getState("button_delete_btn221." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_delete_btn221_pressed_url_value !== undefined ? button_delete_btn221_pressed_url_value : this.#pressed;
this._store.setState("button_delete_btn221." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





async _onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_delete_btn221." + this.__uniq_id + ".pressed", true);

let v_5835407_1 = this._el.closest("#container_all_deleted_projects212").obj.key;

let v_5845418_1 = this._el.closest("#container_all_deleted_projects212").obj.key;

let v_5845421_1 = v_5845418_1?.project_id;




let v_5845414_1 = await v_5835407_1?.delete_project(_call_back, v_5845421_1);





let v_5855431_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_5855435_1 = v_5855431_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5855435_1 + ".selected_category","trash");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_delete_btn221." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_delete_btn221." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_delete_btn221." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonDeleteBtn221(button_delete_btn221){
button_delete_btn221.obj = new ButtonDeleteBtn221(button_delete_btn221);


}












class PageClientOverview224 { // Line_Number: 3
#key;
#is_alert_open;
#open_delete_client_form;




constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof PageClientOverview224) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 7;





this._unsubscribeFns = [];

appContext.register(this._el, this);

















this.#is_alert_open = false;
this._store.registerSchema("page_client_overview224." + this.__uniq_id + ".is_alert_open", this.#is_alert_open);
const get_is_alert_open_from_url = getValueFromUrl("page_client_overview224." + this.__uniq_id + ".is_alert_open");
if(this._store.getState("page_client_overview224." + this.__uniq_id + ".is_alert_open") === undefined){
const effective_value = get_is_alert_open_from_url !== undefined ? get_is_alert_open_from_url : this.#is_alert_open;
this._store.setState("page_client_overview224." + this.__uniq_id + ".is_alert_open", effective_value);
}

this.#open_delete_client_form = false;
this._store.registerSchema("page_client_overview224." + this.__uniq_id + ".open_delete_client_form", this.#open_delete_client_form);
const get_open_delete_client_form_from_url = getValueFromUrl("page_client_overview224." + this.__uniq_id + ".open_delete_client_form");
if(this._store.getState("page_client_overview224." + this.__uniq_id + ".open_delete_client_form") === undefined){
const effective_value = get_open_delete_client_form_from_url !== undefined ? get_open_delete_client_form_from_url : this.#open_delete_client_form;
this._store.setState("page_client_overview224." + this.__uniq_id + ".open_delete_client_form", effective_value);
}
this.#key = "client_overview";


}
set key(val){this.#key = val;}
get key(){return this.#key;}
set is_alert_open(val){this.#is_alert_open = val;}
set open_delete_client_form(val){this.#open_delete_client_form = val;}
get is_alert_open(){return this.#is_alert_open;}
get open_delete_client_form(){return this.#open_delete_client_form;}






_subscribe() {




this._unsubscribeFns.push(
this._store.subscribe("page_client_overview224." + this.__uniq_id + ".is_alert_open", (data) => {
this.#is_alert_open = data;

this._renderQueue.enqueue(this);}));
this._unsubscribeFns.push(
this._store.subscribe("page_client_overview224." + this.__uniq_id + ".open_delete_client_form", (data) => {
this.#open_delete_client_form = data;

this._renderQueue.enqueue(this);}));









}
initUI() {
const _call_back = null;









this._subscribe();





}



















destroy() {












this._store.deleteState("page_client_overview224." + this.__uniq_id + ".is_alert_open");
this._store.router._routes.delete("page_client_overview224." + this.__uniq_id + ".is_alert_open");
this._store.deleteState("page_client_overview224." + this.__uniq_id + ".open_delete_client_form");
this._store.router._routes.delete("page_client_overview224." + this.__uniq_id + ".open_delete_client_form");

this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_PageClientOverview224(page_client_overview224){
page_client_overview224.obj = new PageClientOverview224(page_client_overview224);


}


class ContainerClientHeader225 { // Line_Number: 290
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerClientHeader225) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);

















this.#key = "client_header";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerClientHeader225(container_client_header225){
container_client_header225.obj = new ContainerClientHeader225(container_client_header225);


}


class Container226 { // Line_Number: 291






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Container226) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);


















this.cb_createDynamicWidget1 = this.createDynamicWidget1?.bind(this);

}







async createDynamicWidget1(){
const widTemp = this._el.querySelector(".f_ContainerCurrentClient227");
const tempParent = widTemp.parentNode;

let v_2912902 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_2912911_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_2912911_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_2912911_1 + ".current_client_index");
let v_2912907_1 = await authify_?.current_client_seq(this.cb_createDynamicWidget1, v_2912911_1);




if(v_2912907_1){
for (let [_index, i] of v_2912907_1.entries()){
let container = widTemp.content.cloneNode(true).firstElementChild;
container.key = i;
container._index = _index + 1;
container.style.display = "none";
tempParent.insertBefore(container, widTemp);}
traverseAndExecute(findByAssoRef(this._el, "f_ContainerCurrentClient227"));
}}


_subscribe() {




let ui_authify1_uniq_id_v_2912911_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_2912911_1 + ".current_client_index", (data) => {
this._renderQueue.enqueue([this.v_2922917.bind(this)]);
}));


}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {




this.v_2922917();
}




v_2922917() {
this.createDynamicWidget1();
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

async function f_Container226(container_226){
container_226.obj = new Container226(container_226);


}


class ContainerCurrentClient227 { // Line_Number: 292
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerCurrentClient227) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = this._el._index;







appContext.register(this._el, this);

















this.#key = this._el.key;


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerCurrentClient227(container_current_client227){
container_current_client227.obj = new ContainerCurrentClient227(container_current_client227);


}


class Text228 { // Line_Number: 292






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text228) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2922925 = this.v_2922925?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2922925?.();




}
async v_2922925() {
const _call_back = null;
let v_2922926 = this._el.closest(".container.widget_container").obj?.key;

let v_2922927_1 = v_2922926?.name;
v_2922926?.nameCB(this.cb_v_2922925);



this._el.textContent = v_2922927_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text228(text_228){
text_228.obj = new Text228(text_228);


}




class Text229 { // Line_Number: 293






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text229) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_2932939 = this.v_2932939?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_2932939?.();




}
async v_2932939() {
const _call_back = null;
let v_2932940 = this._el.closest(".container.widget_container").obj?.key;

let v_2932941_1 = v_2932940?.description;
v_2932940?.descriptionCB(this.cb_v_2932939);



this._el.textContent = v_2932941_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text229(text_229){
text_229.obj = new Text229(text_229);


}






class ButtonAddProject230 { // Line_Number: 295
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonAddProject230) {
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














this.#key = "add_project";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_add_project230." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_add_project230." + this.__uniq_id + ".pressed", this.#pressed);
const button_add_project230_pressed_url_value = getValueFromUrl("button_add_project230." + this.__uniq_id + ".pressed");
if(this._store.getState("button_add_project230." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_add_project230_pressed_url_value !== undefined ? button_add_project230_pressed_url_value : this.#pressed;
this._store.setState("button_add_project230." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_add_project230." + this.__uniq_id + ".pressed", true);


let ui_authify1_uniq_id_v_4374179_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_4374179_1 + ".open_add_project_form",true);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_add_project230." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_add_project230." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_add_project230." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonAddProject230(button_add_project230){
button_add_project230.obj = new ButtonAddProject230(button_add_project230);


}






class ButtonClientInfo232 { // Line_Number: 297
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonClientInfo232) {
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














this.#key = "client_info";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_client_info232." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_client_info232." + this.__uniq_id + ".pressed", this.#pressed);
const button_client_info232_pressed_url_value = getValueFromUrl("button_client_info232." + this.__uniq_id + ".pressed");
if(this._store.getState("button_client_info232." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_client_info232_pressed_url_value !== undefined ? button_client_info232_pressed_url_value : this.#pressed;
this._store.setState("button_client_info232." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_client_info232." + this.__uniq_id + ".pressed", true);

let v_2982986_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_2982990_1 = v_2982986_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_2982990_1 + ".selected_category","client_info");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_client_info232." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_client_info232." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_client_info232." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonClientInfo232(button_client_info232){
button_client_info232.obj = new ButtonClientInfo232(button_client_info232);


}






class ButtonDeleteClient234 { // Line_Number: 300
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonDeleteClient234) {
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














this.#key = "delete_client";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_delete_client234." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_delete_client234." + this.__uniq_id + ".pressed", this.#pressed);
const button_delete_client234_pressed_url_value = getValueFromUrl("button_delete_client234." + this.__uniq_id + ".pressed");
if(this._store.getState("button_delete_client234." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_delete_client234_pressed_url_value !== undefined ? button_delete_client234_pressed_url_value : this.#pressed;
this._store.setState("button_delete_client234." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_delete_client234." + this.__uniq_id + ".pressed", true);


let page_client_overview224_uniq_id_v_3013019_1 = this._el.closest("#page_client_overview224").__uniq_id;
this._store.setState("page_client_overview224." + page_client_overview224_uniq_id_v_3013019_1 + ".open_delete_client_form",true);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_delete_client234." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_delete_client234." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_delete_client234." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonDeleteClient234(button_delete_client234){
button_delete_client234.obj = new ButtonDeleteClient234(button_delete_client234);


}







class AlertRedirectionAlert236 { // Line_Number: 303
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof AlertRedirectionAlert236) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);

















this.#key = "redirection_alert";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_AlertRedirectionAlert236(alert_redirection_alert236){
alert_redirection_alert236.obj = new AlertRedirectionAlert236(alert_redirection_alert236);


}











class Button240 { // Line_Number: 306




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Button240) {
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
this._store.subscribe("button_240." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_240." + this.__uniq_id + ".pressed", this.#pressed);
const button_240_pressed_url_value = getValueFromUrl("button_240." + this.__uniq_id + ".pressed");
if(this._store.getState("button_240." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_240_pressed_url_value !== undefined ? button_240_pressed_url_value : this.#pressed;
this._store.setState("button_240." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_240." + this.__uniq_id + ".pressed", true);
_getFileContentAsNode("/src/auth_page_creation_page273.html", (node) => {
let layout = document.querySelector("#ui_authify1");
if (layout != null) {
removeColectionLayouts(layout)
layout.appendChild(node);
node.style.display="flex";
}
});


let page_client_overview224_uniq_id_v_5164837_1 = this._el.closest("#page_client_overview224").__uniq_id;
this._store.setState("page_client_overview224." + page_client_overview224_uniq_id_v_5164837_1 + ".is_alert_open",false);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_240." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_240." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_240." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Button240(button_240){
button_240.obj = new Button240(button_240);


}






class Button242 { // Line_Number: 307




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Button242) {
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
this._store.subscribe("button_242." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_242." + this.__uniq_id + ".pressed", this.#pressed);
const button_242_pressed_url_value = getValueFromUrl("button_242." + this.__uniq_id + ".pressed");
if(this._store.getState("button_242." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_242_pressed_url_value !== undefined ? button_242_pressed_url_value : this.#pressed;
this._store.setState("button_242." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_242." + this.__uniq_id + ".pressed", true);


let page_client_overview224_uniq_id_v_5164837_2 = this._el.closest("#page_client_overview224").__uniq_id;
this._store.setState("page_client_overview224." + page_client_overview224_uniq_id_v_5164837_2 + ".is_alert_open",false);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_242." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_242." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_242." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Button242(button_242){
button_242.obj = new Button242(button_242);


}







class ContainerProjectParent244 { // Line_Number: 309
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerProjectParent244) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);

















this.#key = "project_parent";
this.cb_createDynamicWidget1 = this.createDynamicWidget1?.bind(this);

}
set key(val){this.#key = val;}
get key(){return this.#key;}





async createDynamicWidget1(){
const widTemp = this._el.querySelector(".f_ContainerAllProjects245");
const tempParent = widTemp.parentNode;

let v_3093109 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_3093118_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_3093118_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_3093118_1 + ".current_client_index");
let v_3093114_1 = await authify_?.all_projects_seq(this.cb_createDynamicWidget1, v_3093118_1);




if(v_3093114_1){
for (let [_index, i] of v_3093114_1.entries()){
let container = widTemp.content.cloneNode(true).firstElementChild;
container.key = i;
container._index = _index + 1;
container.style.display = "none";
tempParent.insertBefore(container, widTemp);}
traverseAndExecute(findByAssoRef(this._el, "f_ContainerAllProjects245"));
}}


_subscribe() {




let ui_authify1_uniq_id_v_3093118_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_3093118_1 + ".current_client_index", (data) => {
this._renderQueue.enqueue([this.v_3103124.bind(this)]);
}));


}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {




this.v_3103124();
}




v_3103124() {
this.createDynamicWidget1();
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

async function f_ContainerProjectParent244(container_project_parent244){
container_project_parent244.obj = new ContainerProjectParent244(container_project_parent244);


}


class ContainerAllProjects245 { // Line_Number: 310
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ContainerAllProjects245) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = this._el._index;







appContext.register(this._el, this);

















this.#key = this._el.key;


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ContainerAllProjects245(container_all_projects245){
container_all_projects245.obj = new ContainerAllProjects245(container_all_projects245);


}


class Text246 { // Line_Number: 310






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text246) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_3103132 = this.v_3103132?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_3103132?.();




}
async v_3103132() {
const _call_back = null;
let v_3103133 = this._el.closest(".container.widget_container").obj?.key;

let v_3103134_1 = v_3103133?.name;
v_3103133?.nameCB(this.cb_v_3103132);



this._el.textContent = v_3103134_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text246(text_246){
text_246.obj = new Text246(text_246);


}




class IconInfo247 { // Line_Number: 312
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof IconInfo247) {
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














this.#key = "info";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("icon_info247." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("icon_info247." + this.__uniq_id + ".pressed", this.#pressed);
const icon_info247_pressed_url_value = getValueFromUrl("icon_info247." + this.__uniq_id + ".pressed");
if(this._store.getState("icon_info247." + this.__uniq_id + ".pressed") === undefined){
const effective_value = icon_info247_pressed_url_value !== undefined ? icon_info247_pressed_url_value : this.#pressed;
this._store.setState("icon_info247." + this.__uniq_id + ".pressed", effective_value);
}






this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("icon_info247." + this.__uniq_id + ".pressed", true);
let v_3133162 = this._el.closest(".container.widget_container").obj?.key;

let v_3133163_1 = v_3133162?.project_id;




let v_3133153_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_3133157_1 = v_3133153_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_3133157_1 + ".current_project_index",v_3133163_1);


let v_3143168_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_3143172_1 = v_3143168_1.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_3143172_1 + ".selected_category","project_info");

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("icon_info247." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("icon_info247." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("icon_info247." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_IconInfo247(icon_info247){
icon_info247.obj = new IconInfo247(icon_info247);


}




class Text248 { // Line_Number: 322






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text248) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_3223187 = this.v_3223187?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_3223187?.();




}
async v_3223187() {
const _call_back = null;
let v_3223188 = this._el.closest(".container.widget_container").obj?.key;

let v_3223189_1 = v_3223188?.access_token;
v_3223188?.access_tokenCB(this.cb_v_3223187);



this._el.textContent = v_3223189_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text248(text_248){
text_248.obj = new Text248(text_248);


}




class Icon249 { // Line_Number: 324




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Icon249) {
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
this._store.subscribe("icon_249." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("icon_249." + this.__uniq_id + ".pressed", this.#pressed);
const icon_249_pressed_url_value = getValueFromUrl("icon_249." + this.__uniq_id + ".pressed");
if(this._store.getState("icon_249." + this.__uniq_id + ".pressed") === undefined){
const effective_value = icon_249_pressed_url_value !== undefined ? icon_249_pressed_url_value : this.#pressed;
this._store.setState("icon_249." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("icon_249." + this.__uniq_id + ".pressed", true);
let v_3263213 = this._el.closest(".container.widget_container").obj?.key;

let v_3263214_1 = v_3263213?.access_token;




let v_3263212_1 = writeClipboard_(v_3263214_1);
appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("icon_249." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("icon_249." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("icon_249." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Icon249(icon_249){
icon_249.obj = new Icon249(icon_249);


}




class Icon250 { // Line_Number: 328




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Icon250) {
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
this._store.subscribe("icon_250." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("icon_250." + this.__uniq_id + ".pressed", this.#pressed);
const icon_250_pressed_url_value = getValueFromUrl("icon_250." + this.__uniq_id + ".pressed");
if(this._store.getState("icon_250." + this.__uniq_id + ".pressed") === undefined){
const effective_value = icon_250_pressed_url_value !== undefined ? icon_250_pressed_url_value : this.#pressed;
this._store.setState("icon_250." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





async _onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("icon_250." + this.__uniq_id + ".pressed", true);
let v_5044708 = this._el.closest(".container.widget_container").obj?.key;

let v_5044709_1 = v_5044708?.project_id;





let ui_authify1_uniq_id_v_5044703_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5044703_1 + ".current_project_index",v_5044709_1);

let v_5054713 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_5054722_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_5054722_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_5054722_1 + ".current_project_index");
let v_5054718_1 = await authify_?.regenerate(_call_back, v_5054722_1);





let ui_authify1_uniq_id_v_5064733_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_5064733_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_5064733_1 + ".current_client_index");

let ui_authify1_uniq_id_v_5064727_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5064727_1 + ".current_client_index",v_5064733_1);

let element = document.getElementById("ui_authify1")
traverseAndExecute(element);
appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("icon_250." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("icon_250." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("icon_250." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Icon250(icon_250){
icon_250.obj = new Icon250(icon_250);


}




class Text251 { // Line_Number: 330






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text251) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);





















this.cb_v_3313248 = this.v_3313248?.bind(this);
this.cb_v_3333269 = this.v_3333269?.bind(this);

}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {


this.v_3313248?.();
this.v_3333269?.();


}


v_3313248() {
const _call_back = null;
let v_3303243 = this._el.closest(".container.widget_container").obj?.key;

let v_3303244_1 = v_3303243?.is_valid;




v_3303243?.is_validCB(this.cb_v_3313248);
if(v_3303244_1){



this._el.textContent = "Valid";
}
else{

this._el.classList.contains("condition_text_3_v_3313248") ? this._el.classList.remove("condition_text_3_v_3313248") : null;

}
}
v_3333269() {
const _call_back = null;
let v_3323262 = this._el.closest(".container.widget_container").obj?.key;

let v_3323263_1 = v_3323262?.is_valid;




let v_3323260_1 = !(v_3323263_1);
v_3323262?.is_validCB(this.cb_v_3333269);
if(v_3323260_1){



this._el.textContent = "Expired";
}
else{

this._el.classList.contains("condition_text_3_v_3333269") ? this._el.classList.remove("condition_text_3_v_3333269") : null;

}
}



















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text251(text_251){
text_251.obj = new Text251(text_251);


}




class Text252 { // Line_Number: 334






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Text252) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;










appContext.register(this._el, this);




















this.cb_v_3343290 = this.v_3343290?.bind(this);


}











initUI() {
const _call_back = null;










this.loadUI();




}

loadUI() {
this.v_3343290?.();




}
async v_3343290() {
const _call_back = null;
let v_3343291 = this._el.closest(".container.widget_container").obj?.key;

let v_3343292_1 = v_3343291?.created_time;
v_3343291?.created_timeCB(this.cb_v_3343290);



this._el.textContent = v_3343292_1;
}





















destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Text252(text_252){
text_252.obj = new Text252(text_252);


}






class FormAddProject253 { // Line_Number: 335
#key;
#tick_enabled;




constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof FormAddProject253) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;








this._unsubscribeFns = [];

appContext.register(this._el, this);

















this.#tick_enabled = false;
this._store.registerSchema("form_add_project253." + this.__uniq_id + ".tick_enabled", this.#tick_enabled);
const get_tick_enabled_from_url = getValueFromUrl("form_add_project253." + this.__uniq_id + ".tick_enabled");
if(this._store.getState("form_add_project253." + this.__uniq_id + ".tick_enabled") === undefined){
const effective_value = get_tick_enabled_from_url !== undefined ? get_tick_enabled_from_url : this.#tick_enabled;
this._store.setState("form_add_project253." + this.__uniq_id + ".tick_enabled", effective_value);
}
this.#key = "add_project";


}
set key(val){this.#key = val;}
get key(){return this.#key;}
set tick_enabled(val){this.#tick_enabled = val;}
get tick_enabled(){return this.#tick_enabled;}






_subscribe() {




this._unsubscribeFns.push(
this._store.subscribe("form_add_project253." + this.__uniq_id + ".tick_enabled", (data) => {
this.#tick_enabled = data;

this._renderQueue.enqueue(this);}));









}
initUI() {
const _call_back = null;









this._subscribe();





}



















destroy() {












this._store.deleteState("form_add_project253." + this.__uniq_id + ".tick_enabled");
this._store.router._routes.delete("form_add_project253." + this.__uniq_id + ".tick_enabled");

this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_FormAddProject253(form_add_project253){
form_add_project253.obj = new FormAddProject253(form_add_project253);


}





class TextField255 { // Line_Number: 630






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof TextField255) {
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


let ui_authify1_uniq_id_v_6305916_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_6305916_1 + ".open_add_project_form", (data) => {
this._renderQueue.enqueue([this.v_6315922.bind(this)]);

}));







}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_6315922?.();


}


v_6315922() {
const _call_back = null;

let ui_authify1_uniq_id_v_6305916_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_6305916_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_6305916_1 + ".open_add_project_form");
let v_6305913_1 = !(v_6305916_1);

if(v_6305913_1){



this._el.value = "";
}
else{

this._el.classList.contains("condition_text_field_1_v_6315922") ? this._el.classList.remove("condition_text_field_1_v_6315922") : null;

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

async function f_TextField255(text_field_255){
text_field_255.obj = new TextField255(text_field_255);


}







class TextArea257 { // Line_Number: 634






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof TextArea257) {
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


let ui_authify1_uniq_id_v_6345962_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_6345962_1 + ".open_add_project_form", (data) => {
this._renderQueue.enqueue([this.v_6355968.bind(this)]);

}));







}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_6355968?.();


}


v_6355968() {
const _call_back = null;

let ui_authify1_uniq_id_v_6345962_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_6345962_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_6345962_1 + ".open_add_project_form");
let v_6345959_1 = !(v_6345962_1);

if(v_6345959_1){



this._el.value = "";
}
else{

this._el.classList.contains("condition_text_area_1_v_6355968") ? this._el.classList.remove("condition_text_area_1_v_6355968") : null;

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

async function f_TextArea257(text_area_257){
text_area_257.obj = new TextArea257(text_area_257);


}







class TextField259 { // Line_Number: 638






constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof TextField259) {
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


let ui_authify1_uniq_id_v_6386008_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_6386008_1 + ".open_add_project_form", (data) => {
this._renderQueue.enqueue([this.v_6396014.bind(this)]);

}));







}
initUI() {
const _call_back = null;









this._subscribe();
this.loadUI();




}

loadUI() {


this.v_6396014?.();


}


v_6396014() {
const _call_back = null;

let ui_authify1_uniq_id_v_6386008_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_6386008_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_6386008_1 + ".open_add_project_form");
let v_6386005_1 = !(v_6386008_1);

if(v_6386005_1){



this._el.value = "";
}
else{

this._el.classList.contains("condition_text_field_2_v_6396014") ? this._el.classList.remove("condition_text_field_2_v_6396014") : null;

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

async function f_TextField259(text_field_259){
text_field_259.obj = new TextField259(text_field_259);


}







class ButtonAddProject261 { // Line_Number: 641
#key;



#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof ButtonAddProject261) {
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














this.#key = "add_project";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {






this._unsubscribeFns.push(
this._store.subscribe("button_add_project261." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_add_project261." + this.__uniq_id + ".pressed", this.#pressed);
const button_add_project261_pressed_url_value = getValueFromUrl("button_add_project261." + this.__uniq_id + ".pressed");
if(this._store.getState("button_add_project261." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_add_project261_pressed_url_value !== undefined ? button_add_project261_pressed_url_value : this.#pressed;
this._store.setState("button_add_project261." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





async _onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_add_project261." + this.__uniq_id + ".pressed", true);

let v_4514303_1_parent_selector_ident = this._el.closest("#form_add_project253") || this._el.querySelector("#form_add_project253")
let v_4514303_1 = v_4514303_1_parent_selector_ident ? findNearestMatchesPerBranch(v_4514303_1_parent_selector_ident, "#text_field_259")[0] : null;
if(!v_4514303_1) return;
let v_4514307_1 = v_4514303_1?.["value"];

let ui_authify1_uniq_id_v_4514294_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_4514294_1 + ".current_project_scope",v_4514307_1);



let ui_authify1_uniq_id_v_4524312_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_4524312_1 + ".current_project_index",0);


let ui_authify1_uniq_id_v_4544321_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_4544321_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_4544321_1 + ".current_client_id");

let ui_authify1_uniq_id_v_4554326_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_4554326_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_4554326_1 + ".current_project_scope");

let ui_authify1_uniq_id_v_4564330_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_4564330_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_4564330_1 + ".current_client_index");

let ui_authify1_uniq_id_v_4574334_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_4574334_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_4574334_1 + ".current_project_index");
console.log(v_4544321_1,v_4554326_1,v_4564330_1,v_4574334_1);
let v_4584338 = this._el.closest(".ui.authify.widget_container").obj?.key;

let v_4604350_1_parent_selector_ident = this._el.closest("#form_add_project253") || this._el.querySelector("#form_add_project253")
let v_4604350_1 = v_4604350_1_parent_selector_ident ? findNearestMatchesPerBranch(v_4604350_1_parent_selector_ident, "#text_field_255")[0] : null;
if(!v_4604350_1) return;
let v_4604354_1 = v_4604350_1?.["value"];

let v_4614364_1_parent_selector_ident = this._el.closest("#form_add_project253") || this._el.querySelector("#form_add_project253")
let v_4614364_1 = v_4614364_1_parent_selector_ident ? findNearestMatchesPerBranch(v_4614364_1_parent_selector_ident, "#text_area_257")[0] : null;
if(!v_4614364_1) return;
let v_4614368_1 = v_4614364_1?.["value"];

let form_add_project253_uniq_id_v_4634387_1 = this._el.closest("#form_add_project253").__uniq_id;
let v_4634387_1 = appContext.store.getState("form_add_project253." + form_add_project253_uniq_id_v_4634387_1 + ".tick_enabled");




let v_4624377_1_parent_selector_ident = this._el.closest("#form_add_project253") || this._el.querySelector("#form_add_project253")
let v_4624377_1 = v_4624377_1_parent_selector_ident ? findNearestMatchesPerBranch(v_4624377_1_parent_selector_ident, "#text_field_259")[0] : null;
if(!v_4624377_1) return;
let v_4624381_1 = v_4624377_1?.["value"];

let ui_authify1_uniq_id_v_4654396_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_4654396_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_4654396_1 + ".current_client_index");

let v_4604343_1 = await authify_?.add_project(_call_back, v_4604354_1, v_4614368_1, v_4634387_1, "", "", "1111-11-11", v_4624381_1, v_4654396_1, true);






let page_client_overview224_uniq_id_v_4694410_1 = this._el.closest("#page_client_overview224").__uniq_id;
this._store.setState("page_client_overview224." + page_client_overview224_uniq_id_v_4694410_1 + ".is_alert_open",true);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_add_project261." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_add_project261." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_add_project261." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_ButtonAddProject261(button_add_project261){
button_add_project261.obj = new ButtonAddProject261(button_add_project261);


}






class Button263 { // Line_Number: 642




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Button263) {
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
this._store.subscribe("button_263." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_263." + this.__uniq_id + ".pressed", this.#pressed);
const button_263_pressed_url_value = getValueFromUrl("button_263." + this.__uniq_id + ".pressed");
if(this._store.getState("button_263." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_263_pressed_url_value !== undefined ? button_263_pressed_url_value : this.#pressed;
this._store.setState("button_263." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_263." + this.__uniq_id + ".pressed", true);


let ui_authify1_uniq_id_v_4424213_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_4424213_1 + ".open_add_project_form",false);


console.log("abcoa");
appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_263." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_263." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_263." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Button263(button_263){
button_263.obj = new Button263(button_263);


}






class Image265 { // Line_Number: 643




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Image265) {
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
this._store.subscribe("image_265." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("image_265." + this.__uniq_id + ".pressed", this.#pressed);
const image_265_pressed_url_value = getValueFromUrl("image_265." + this.__uniq_id + ".pressed");
if(this._store.getState("image_265." + this.__uniq_id + ".pressed") === undefined){
const effective_value = image_265_pressed_url_value !== undefined ? image_265_pressed_url_value : this.#pressed;
this._store.setState("image_265." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("image_265." + this.__uniq_id + ".pressed", true);

let form_add_project253_uniq_id_v_4474260_1 = this._el.closest("#form_add_project253").__uniq_id;
let v_4474260_1 = appContext.store.getState("form_add_project253." + form_add_project253_uniq_id_v_4474260_1 + ".tick_enabled");
let v_4474257_1 = !(v_4474260_1);

let form_add_project253_uniq_id_v_4474252_1 = this._el.closest("#form_add_project253").__uniq_id;
this._store.setState("form_add_project253." + form_add_project253_uniq_id_v_4474252_1 + ".tick_enabled",v_4474257_1);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("image_265." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("image_265." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("image_265." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Image265(image_265){
image_265.obj = new Image265(image_265);


}




class Image266 { // Line_Number: 644




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Image266) {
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
this._store.subscribe("image_266." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("image_266." + this.__uniq_id + ".pressed", this.#pressed);
const image_266_pressed_url_value = getValueFromUrl("image_266." + this.__uniq_id + ".pressed");
if(this._store.getState("image_266." + this.__uniq_id + ".pressed") === undefined){
const effective_value = image_266_pressed_url_value !== undefined ? image_266_pressed_url_value : this.#pressed;
this._store.setState("image_266." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("image_266." + this.__uniq_id + ".pressed", true);

let form_add_project253_uniq_id_v_4474260_2 = this._el.closest("#form_add_project253").__uniq_id;
let v_4474260_2 = appContext.store.getState("form_add_project253." + form_add_project253_uniq_id_v_4474260_2 + ".tick_enabled");
let v_4474257_2 = !(v_4474260_2);

let form_add_project253_uniq_id_v_4474252_2 = this._el.closest("#form_add_project253").__uniq_id;
this._store.setState("form_add_project253." + form_add_project253_uniq_id_v_4474252_2 + ".tick_enabled",v_4474257_2);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("image_266." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("image_266." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("image_266." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Image266(image_266){
image_266.obj = new Image266(image_266);


}









class Button269 { // Line_Number: 680




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Button269) {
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
this._store.subscribe("button_269." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_269." + this.__uniq_id + ".pressed", this.#pressed);
const button_269_pressed_url_value = getValueFromUrl("button_269." + this.__uniq_id + ".pressed");
if(this._store.getState("button_269." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_269_pressed_url_value !== undefined ? button_269_pressed_url_value : this.#pressed;
this._store.setState("button_269." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





_onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_269." + this.__uniq_id + ".pressed", true);


let page_client_overview224_uniq_id_v_5385004_1 = this._el.closest("#page_client_overview224").__uniq_id;
this._store.setState("page_client_overview224." + page_client_overview224_uniq_id_v_5385004_1 + ".open_delete_client_form",false);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_269." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_269." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_269." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Button269(button_269){
button_269.obj = new Button269(button_269);


}






class Button271 { // Line_Number: 681




#pressed;

constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof Button271) {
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
this._store.subscribe("button_271." + this.__uniq_id + ".pressed", (data) => {
this.#pressed = data;
this._renderQueue.enqueue([]);

}));




}
initUI() {
const _call_back = null;



this.#pressed = false;
this._store.registerSchema("button_271." + this.__uniq_id + ".pressed", this.#pressed);
const button_271_pressed_url_value = getValueFromUrl("button_271." + this.__uniq_id + ".pressed");
if(this._store.getState("button_271." + this.__uniq_id + ".pressed") === undefined){
const effective_value = button_271_pressed_url_value !== undefined ? button_271_pressed_url_value : this.#pressed;
this._store.setState("button_271." + this.__uniq_id + ".pressed", effective_value);
}





this._subscribe();





}





async _onClick(e){
const _call_back = null;
e.stopPropagation();
this._store.setState("button_271." + this.__uniq_id + ".pressed", true);
let v_5445037 = this._el.closest(".ui.authify.widget_container").obj?.key;

let ui_authify1_uniq_id_v_5445046_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_5445046_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_5445046_1 + ".current_client_index");
let v_5445042_1 = await authify_?.move_to_trash(_call_back, v_5445046_1);






let ui_authify1_uniq_id_v_5455052_1 = document.getElementById("ui_authify1").obj.__uniq_id;
this._store.setState("ui_authify1." + ui_authify1_uniq_id_v_5455052_1 + ".selected_category","clients");



let page_client_overview224_uniq_id_v_5465059_1 = this._el.closest("#page_client_overview224").__uniq_id;
this._store.setState("page_client_overview224." + page_client_overview224_uniq_id_v_5465059_1 + ".open_delete_client_form",false);

appContext.setLastClicked(this);
requestAnimationFrame(()=>{_updateLayerInfo_();})
}



_onMouseOffClick(){
const _call_back = null;
this._store.setState("button_271." + this.__uniq_id + ".pressed", false);

}









destroy() {
this._el.removeEventListener('click', this._onClick);












this._store.deleteState("button_271." + this.__uniq_id + ".pressed");
this._store.router._routes.delete("button_271." + this.__uniq_id + ".pressed");
this._unsubscribeFns.forEach(fn => fn && fn());
this._unsubscribeFns = [];


if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_Button271(button_271){
button_271.obj = new Button271(button_271);


}








class AuthPageCreationPage273 { // Line_Number: 4
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof AuthPageCreationPage273) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 1;






let ui_authify1_uniq_id_v_3553455_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_3553455_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_3553455_1 + ".current_client_id");
let v_3573465_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_3573469_1 = v_3573465_1.__uniq_id;
let v_3573469_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_3573469_1 + ".current_project_scope");



const v_3623511_1 =  () => {


let v_3623511_1 = "web"=="web";
return v_3623511_1;
}

let v_3633519_1 =  (() => { 
if(v_3623511_1()){



let v_3633527_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_3633531_1 = v_3633527_1.__uniq_id;
let v_3633531_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_3633531_1 + ".current_client_index");
let v_3633537_1 = v_3633531_1?.toString();


let ui_authify1_uniq_id_v_3633543_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_3633543_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_3633543_1 + ".current_project_index");
let v_3633549_1 = v_3633543_1?.toString();

let v_3633522_1 = ["{", "\"clientId\" : ", v_3633537_1, ",\"projectId\" : ", v_3633549_1, ",\"target\" : \"web\"}"];
let v_3633521_1 = v_3633522_1.join("");
return v_3633521_1;
}
else{



let v_3653576_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_3653580_1 = v_3653576_1.__uniq_id;
let v_3653580_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_3653580_1 + ".current_client_index");
let v_3653586_1 = v_3653580_1?.toString();


let ui_authify1_uniq_id_v_3653592_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_3653592_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_3653592_1 + ".current_project_index");
let v_3653598_1 = v_3653592_1?.toString();

let v_3653571_1 = ["{", "\"clientId\" : ", v_3653586_1, ",\"projectId\" : ", v_3653598_1, ",\"target\" : \"desktop\"}"];
let v_3653570_1 = v_3653571_1.join("");
return v_3653570_1;
}
})();
let v_3623605_1 = v_3633519_1;
let request_url_param = new URLSearchParams({
"response_type":"code","client_id":v_3553455_1,"scope":v_3573469_1,"redirect_uri":"http://localhost:2507/newProject","access_type":"offline","prompt":"consent","state":v_3623605_1
});
window.location.href = "https://accounts.zoho.in/oauth/v2/auth"+'?'+request_url_param.toString();
this._unsubscribeFns = [];

appContext.register(this._el, this);

















this.#key = "creation_page";


}
set key(val){this.#key = val;}
get key(){return this.#key;}








_subscribe() {

let ui_authify1_uniq_id_v_3553455_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_3573465_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_3573469_1 = v_3573465_1.__uniq_id;
let v_3633527_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_3633531_1 = v_3633527_1.__uniq_id;

let ui_authify1_uniq_id_v_3633543_1 = document.getElementById("ui_authify1").obj.__uniq_id;
let v_3653576_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_3653580_1 = v_3653576_1.__uniq_id;

let ui_authify1_uniq_id_v_3653592_1 = document.getElementById("ui_authify1").obj.__uniq_id;




this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_3553455_1 + ".current_client_id", (data) => {
this._renderQueue.enqueue([this.v_3523437?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_3573469_1 + ".current_project_scope", (data) => {
this._renderQueue.enqueue([this.v_3523437?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_3633531_1 + ".current_client_index", (data) => {
this._renderQueue.enqueue([this.v_3523437?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_3633543_1 + ".current_project_index", (data) => {
this._renderQueue.enqueue([this.v_3523437?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_3653580_1 + ".current_client_index", (data) => {
this._renderQueue.enqueue([this.v_3523437?.bind(this)]);

}));
this._unsubscribeFns.push(
this._store.subscribe("ui_authify1." + ui_authify1_uniq_id_v_3653592_1 + ".current_project_index", (data) => {
this._renderQueue.enqueue([this.v_3523437?.bind(this)]);

}));








}
initUI() {
const _call_back = null;









this._subscribe();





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

async function f_AuthPageCreationPage273(auth_page_creation_page273){
auth_page_creation_page273.obj = new AuthPageCreationPage273(auth_page_creation_page273);


}




class AuthPageRefreshPage274 { // Line_Number: 4
#key;





constructor(el, store = appContext.store, renderQueue = appContext.renderQueue, state_tracker = appContext.state_tracker) {

if (!(el instanceof Element)) throw new Error("Needs a DOM element");
this._el = el;
if (el.obj instanceof AuthPageRefreshPage274) {
return el.obj;
}
this._store = store;
this._renderQueue = renderQueue;
this._keyboard = appContext.keyboard;

this.__uniq_id = assignInstanceID(this._el);

this._state_tracker = state_tracker;


this._index = 2;







appContext.register(this._el, this);

















this.#key = "refresh_page";


}
set key(val){this.#key = val;}
get key(){return this.#key;}





























destroy() {

















if (this._el?.obj === this) {
delete this._el.obj;
}
this.UiInitialized = false;
}
}

async function f_AuthPageRefreshPage274(auth_page_refresh_page274){
auth_page_refresh_page274.obj = new AuthPageRefreshPage274(auth_page_refresh_page274);


}



