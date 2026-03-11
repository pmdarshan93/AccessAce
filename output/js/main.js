

let authify_; // -- global variable for module
class Authify2652{ // Line_Number: 2652

#dashboard_info_seq;
#week_activity_seq;
#clients_seq;
#log_seq;
#recent_activity_seq;
#sample_seq;
#project_seq;
#current_project_index;
#__dashboard_info_seq_state_uniq_id;
#__week_activity_seq_state_uniq_id;
#__clients_seq_state_uniq_id;
#__log_seq_state_uniq_id;
#__recent_activity_seq_state_uniq_id;
#__sample_seq_state_uniq_id;
#__project_seq_state_uniq_id;
#__current_project_index_state_uniq_id;
#__id;
#__authify_state_uniq_id;
constructor(dashboard_info_seq, week_activity_seq, clients_seq, log_seq, recent_activity_seq, sample_seq, project_seq, current_project_index){
this._subscriptionRegistry = new Map();   // key → { set, subscribed }
this._subscriptions = [];
this.#dashboard_info_seq = dashboard_info_seq;
this.#week_activity_seq = week_activity_seq;
this.#clients_seq = clients_seq;
this.#log_seq = log_seq;
this.#recent_activity_seq = recent_activity_seq;
this.#sample_seq = sample_seq;
this.#project_seq = project_seq;
this.#current_project_index = current_project_index;
this.#__dashboard_info_seq_state_uniq_id= assignStateInstanceID();
this.#__week_activity_seq_state_uniq_id= assignStateInstanceID();
this.#__clients_seq_state_uniq_id= assignStateInstanceID();
this.#__log_seq_state_uniq_id= assignStateInstanceID();
this.#__recent_activity_seq_state_uniq_id= assignStateInstanceID();
this.#__sample_seq_state_uniq_id= assignStateInstanceID();
this.#__project_seq_state_uniq_id= assignStateInstanceID();
this.#__current_project_index_state_uniq_id= assignStateInstanceID();
this.#__authify_state_uniq_id = assignStateInstanceID();
this._renderQueue = appContext.renderQueue;
}
dynamic(){return ["dashboard_info_seq","week_activity_seq","clients_seq","log_seq","recent_activity_seq","sample_seq","project_seq"]};
setParent(val){};
getParent(){};
setUniqFields(){
this.#__id = Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}
set dashboard_info_seq(val){this.#dashboard_info_seq = val;}
set week_activity_seq(val){this.#week_activity_seq = val;}
set clients_seq(val){this.#clients_seq = val;}
set log_seq(val){this.#log_seq = val;}
set recent_activity_seq(val){this.#recent_activity_seq = val;}
set sample_seq(val){this.#sample_seq = val;}
set project_seq(val){this.#project_seq = val;}
set current_project_index(val){this.#current_project_index = val;}
get dashboard_info_seq(){return this.#dashboard_info_seq;}
get week_activity_seq(){return this.#week_activity_seq;}
get clients_seq(){return this.#clients_seq;}
get log_seq(){return this.#log_seq;}
get recent_activity_seq(){return this.#recent_activity_seq;}
get sample_seq(){return this.#sample_seq;}
get project_seq(){return this.#project_seq;}
get current_project_index(){return this.#current_project_index;}
dashboard_info_seqCB(_call_back = null){
appContext.state_tracker._initSubscription("dashboard_info_seq", this.__dashboard_info_seq_state_uniq_id, _call_back, this);
}
week_activity_seqCB(_call_back = null){
appContext.state_tracker._initSubscription("week_activity_seq", this.__week_activity_seq_state_uniq_id, _call_back, this);
}
clients_seqCB(_call_back = null){
appContext.state_tracker._initSubscription("clients_seq", this.__clients_seq_state_uniq_id, _call_back, this);
}
log_seqCB(_call_back = null){
appContext.state_tracker._initSubscription("log_seq", this.__log_seq_state_uniq_id, _call_back, this);
}
recent_activity_seqCB(_call_back = null){
appContext.state_tracker._initSubscription("recent_activity_seq", this.__recent_activity_seq_state_uniq_id, _call_back, this);
}
sample_seqCB(_call_back = null){
appContext.state_tracker._initSubscription("sample_seq", this.__sample_seq_state_uniq_id, _call_back, this);
}
project_seqCB(_call_back = null){
appContext.state_tracker._initSubscription("project_seq", this.__project_seq_state_uniq_id, _call_back, this);
}
current_project_indexCB(_call_back = null){
appContext.state_tracker._initSubscription("current_project_index", this.__current_project_index_state_uniq_id, _call_back, this);
}
set __dashboard_info_seq_state_uniq_id(val){this.#__dashboard_info_seq_state_uniq_id = val;}
set __week_activity_seq_state_uniq_id(val){this.#__week_activity_seq_state_uniq_id = val;}
set __clients_seq_state_uniq_id(val){this.#__clients_seq_state_uniq_id = val;}
set __log_seq_state_uniq_id(val){this.#__log_seq_state_uniq_id = val;}
set __recent_activity_seq_state_uniq_id(val){this.#__recent_activity_seq_state_uniq_id = val;}
set __sample_seq_state_uniq_id(val){this.#__sample_seq_state_uniq_id = val;}
set __project_seq_state_uniq_id(val){this.#__project_seq_state_uniq_id = val;}
set __current_project_index_state_uniq_id(val){this.#__current_project_index_state_uniq_id = val;}
get __dashboard_info_seq_state_uniq_id(){return this.#__dashboard_info_seq_state_uniq_id;}
get __week_activity_seq_state_uniq_id(){return this.#__week_activity_seq_state_uniq_id;}
get __clients_seq_state_uniq_id(){return this.#__clients_seq_state_uniq_id;}
get __log_seq_state_uniq_id(){return this.#__log_seq_state_uniq_id;}
get __recent_activity_seq_state_uniq_id(){return this.#__recent_activity_seq_state_uniq_id;}
get __sample_seq_state_uniq_id(){return this.#__sample_seq_state_uniq_id;}
get __project_seq_state_uniq_id(){return this.#__project_seq_state_uniq_id;}
get __current_project_index_state_uniq_id(){return this.#__current_project_index_state_uniq_id;}
set __id(val){this.#__id = val;}
get __id(){return this.#__id;}
set __authify_state_uniq_id(val){this.#__authify_state_uniq_id = val;}
get __authify_state_uniq_id(){return this.#__authify_state_uniq_id;}
toJSON() {
return{
dashboard_info_seq: this.#dashboard_info_seq?.map(element => element.toJSON()),
week_activity_seq: this.#week_activity_seq?.map(element => element.toJSON()),
clients_seq: this.#clients_seq?.map(element => element.toJSON()),
log_seq: this.#log_seq?.map(element => element.toJSON()),
recent_activity_seq: this.#recent_activity_seq?.map(element => element.toJSON()),
sample_seq: this.#sample_seq?.map(element => element.toJSON()),
project_seq: this.#project_seq?.map(element => element.toJSON()),
current_project_index: this.#current_project_index,
__id : this.#__id
};
}
static fromJSON(json) {
const dashboard_info_seq = json.dashboard_info_seq.map(item => AuthifyDashboardInfoSeq2653.fromJSON(item));
const week_activity_seq = json.week_activity_seq.map(item => AuthifyWeekActivitySeq2659.fromJSON(item));
const clients_seq = json.clients_seq.map(item => AuthifyClientsSeq2666.fromJSON(item));
const log_seq = json.log_seq.map(item => AuthifyLogSeq2684.fromJSON(item));
const recent_activity_seq = json.recent_activity_seq.map(item => AuthifyRecentActivitySeq2689.fromJSON(item));
const sample_seq = json.sample_seq.map(item => AuthifySampleSeq2696.fromJSON(item));
const project_seq = json.project_seq.map(item => AuthifyProjectSeq2708.fromJSON(item));
const current_project_index = json.current_project_index;
const return_instance = new Authify2652(dashboard_info_seq,week_activity_seq,clients_seq,log_seq,recent_activity_seq,sample_seq,project_seq,current_project_index);
return_instance.__id = json.__id;
return return_instance;
}
clear_all (_call_back = null, id) {
return (async()=>{
let request_url_method = "POST";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/clearClientTrash");

let request_url_param = new URLSearchParams({});
request_url.search = request_url_param.toString();

let request_url_attribute = JSON.stringify({"id":id});

let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}, body: request_url_attribute});
try{
if (response_) {

let element = document.getElementById("ui_authify1")
traverseAndExecute(element);

console.log("clear_all");

}}
catch(e){
console.log("Error: ", e)
}
})();
}
all_sample_seq (_call_back = null) {
let authify = this;


let v_272427703_1 = authify_?.sample_seq;
authify_?.sample_seqCB(_call_back);



authify_?.sample_seqCB(_call_back);
appContext.state_tracker._initSubscription("all_sample_seq", authify.__sample_seq_state_uniq_id, _call_back, this);

return v_272427703_1;
}
regenerate (_call_back = null, project_id) {
return (async()=>{
let request_url_method = "POST";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/regenerateToken");

let request_url_param = new URLSearchParams({});
request_url.search = request_url_param.toString();

let request_url_attribute = JSON.stringify({"projectId":project_id});

let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}, body: request_url_attribute});
try{
if (response_) {


console.log("Token Regenerated");

}}
catch(e){
console.log("Error: ", e)
}
})();
}
delete_project (_call_back = null, project_id) {
return (async()=>{
let request_url_method = "POST";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/deleteProject");

let request_url_param = new URLSearchParams({});
request_url.search = request_url_param.toString();

let request_url_attribute = JSON.stringify({"project_id":project_id});

let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}, body: request_url_attribute});
try{
if (response_) {

let element = document.getElementById("ui_authify1")
traverseAndExecute(element);

console.log("client deleted");

}}
catch(e){
console.log("Error: ", e)
}
})();
}
add_sample (_call_back = null, client_trash_seq) {
let authify = this;
try {

let v_273027755_1 = [];
let sample_seq = appContext.manager.create("AuthifySampleSeq2696", v_273027755_1);
sample_seq.setUniqFields();
appContext.manager.instances.set(sample_seq.__id, sample_seq);

sample_seq.setParent(authify_);
authify_.sample_seq.push(sample_seq);
appContext.state_tracker.notify(authify_.__sample_seq_state_uniq_id);

appContext.manager._save();

} catch (err) {

}




}
edit_project (_call_back = null, name, description, auto_regeneration, project_id, scopes) {
return (async()=>{
let request_url_method = "POST";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/editProject");

let request_url_param = new URLSearchParams({});
request_url.search = request_url_param.toString();

let request_url_attribute = JSON.stringify({"name":name,"description":description,"scopes":scopes,"auto_regeneration":auto_regeneration,"project_id":project_id});

let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}, body: request_url_attribute});
try{
if (response_) {
let cloned_response_v_9548193 = response_.clone();
let json_response_v_9548194 = cloned_response_v_9548193.headers.get("content-type")?.includes("application/json") ? await cloned_response_v_9548193.json() : null;

let v_9548197_1 = json_response_v_9548194["is_scope_changed"];
let cloned_response_v_9538178 = response_.clone();
let json_response_v_9538179 = cloned_response_v_9538178.headers.get("content-type")?.includes("application/json") ? await cloned_response_v_9538178.json() : null;

let v_9538182_1 = json_response_v_9538179["is_scope_changed"];
console.log(v_9538182_1);
const v_9568209_1 =  () => {

return v_9548197_1;
}


if(v_9568209_1()){
let v_9578223_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_9578227_1 = v_9578223_1.__uniq_id;
let v_9578227_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_9578227_1 + ".current_project_index");
let v_9578213_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_9578217_1 = v_9578213_1.__uniq_id;
appContext.store.setState("ui_authify1." + ui_authify1_uniq_id_v_9578217_1 + ".current_project_index",v_9578227_1);

let element = document.getElementById("ui_authify1")
traverseAndExecute(element);

}
else{
let v_9628275_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_9628279_1 = v_9628275_1.__uniq_id;
let v_9628279_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_9628279_1 + ".current_project_index");
let v_9628265_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_9628269_1 = v_9628265_1.__uniq_id;
appContext.store.setState("ui_authify1." + ui_authify1_uniq_id_v_9628269_1 + ".current_project_index",v_9628279_1);

_getFileContentAsNode("/src/auth_page_creation_page273.html", (node) => {
let layout = document.querySelector("#ui_authify1");
if (layout != null) {
removeColectionLayouts(layout)
layout.appendChild(node);
node.style.display="flex";
}
});

}



}}
catch(e){
console.log("Error: ", e)
}
})();
}
add_deleted_client (_call_back = null, id, name, client_id, deleted_date) {
let authify = this;
try {




let client_trash_seq = appContext.manager.create("SampleSeqClientTrashSeq2697", id, name, client_id, deleted_date);
client_trash_seq.setUniqFields();
appContext.manager.instances.set(client_trash_seq.__id, client_trash_seq);


let v_273427809_1 = authify_?.sample_seq;
authify_?.sample_seqCB(_call_back);


v_273427809_1 = v_273427809_1[1 - 1]


client_trash_seq.setParent(v_273427809_1);
v_273427809_1.client_trash_seq.push(client_trash_seq);
appContext.state_tracker.notify(v_273427809_1.__client_trash_seq_state_uniq_id);

appContext.manager._save();

} catch (err) {

}




}
all_deleted_clients_seq (_call_back = null, current_page) {
return (async()=>{
let request_url_method = "GET";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/getAllClientTrash");

let request_url_param = new URLSearchParams({"current_page":current_page});
request_url.search = request_url_param.toString();


let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}});
try{
if (response_) {
let cloned_response_v_8677628 = response_.clone();
let json_response_v_8677629 = cloned_response_v_8677628.headers.get("content-type")?.includes("application/json") ? await cloned_response_v_8677628.json() : null;

let v_8677632_1 = json_response_v_8677629["data"];

let v_8717657_1 = [];
v_8677632_1.forEach((json_task) => {

let v_8727663_1 = json_task.trash_id;

let v_8737674_1 = json_task.name;

let v_8747684_1 = json_task.client_id;

let v_8757694_1 = json_task.deleted_date;
let v_8727659_1 = new SampleSeqClientTrashSeq2697(v_8727663_1, v_8737674_1, v_8747684_1, v_8757694_1);
v_8727659_1.setUniqFields();
if(v_8727659_1 != null){
v_8717657_1.push(v_8727659_1);
}
});

console.log(v_8677632_1);

return v_8717657_1;
}}
catch(e){
console.log("Error: ", e)
}
})();
}
all_deleted_projects_seq (_call_back = null, current_page) {
return (async()=>{
let request_url_method = "GET";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/getAllProjectTrash");

let request_url_param = new URLSearchParams({"current_page":current_page});
request_url.search = request_url_param.toString();


let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}});
try{
if (response_) {
let cloned_response_v_8847739 = response_.clone();
let json_response_v_8847740 = cloned_response_v_8847739.headers.get("content-type")?.includes("application/json") ? await cloned_response_v_8847739.json() : null;

let v_8847743_1 = json_response_v_8847740["data"];

let v_8887768_1 = [];
v_8847743_1.forEach((json_task) => {

let v_8897774_1 = json_task.client_id;

let v_8907785_1 = json_task.name;

let v_8917795_1 = json_task.project_id;

let v_8927805_1 = json_task.deleted_date;

let v_8937815_1 = json_task.description;
let v_8897770_1 = new ProjectSeqProjectTrashSeq2709(v_8897774_1, v_8907785_1, v_8917795_1, v_8927805_1, v_8937815_1);
v_8897770_1.setUniqFields();
if(v_8897770_1 != null){
v_8887768_1.push(v_8897770_1);
}
});

console.log(v_8847743_1);

return v_8887768_1;
}}
catch(e){
console.log("Error: ", e)
}
})();
}
all_week_activity_seq (_call_back = null, current_page) {
return (async()=>{
let request_url_method = "GET";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/last_week_activity");

let request_url_param = new URLSearchParams({"current_page":current_page});
request_url.search = request_url_param.toString();


let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}});
try{
if (response_) {
let cloned_response_v_9838405 = response_.clone();
let json_response_v_9838406 = cloned_response_v_9838405.headers.get("content-type")?.includes("application/json") ? await cloned_response_v_9838405.json() : null;

let v_9838409_1 = json_response_v_9838406["data"];

let v_9888433_1 = [];
v_9838409_1.forEach((json_task) => {

let v_9898439_1 = json_task.create;

let v_9908450_1 = json_task.up_create;

let v_9918460_1 = json_task.delete;

let v_9928470_1 = json_task.up_delete;

let v_9938480_1 = json_task.regenerate;

let v_9948490_1 = json_task.up_regenerate;
let v_9898435_1 = new AuthifyWeekActivitySeq2659(v_9898439_1, v_9908450_1, v_9918460_1, v_9928470_1, v_9938480_1, v_9948490_1);
v_9898435_1.setUniqFields();
if(v_9898435_1 != null){
v_9888433_1.push(v_9898435_1);
}
});

console.log("fetched all Activity");

console.log(v_9838409_1);

return v_9888433_1;
}}
catch(e){
console.log("Error: ", e)
}
})();
}
all_recent_activity_seq (_call_back = null, current_page) {
return (async()=>{
let request_url_method = "GET";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/recentActivity");

let request_url_param = new URLSearchParams({"current_page":current_page});
request_url.search = request_url_param.toString();


let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}});
try{
if (response_) {
let cloned_response_v_10398780 = response_.clone();
let json_response_v_10398781 = cloned_response_v_10398780.headers.get("content-type")?.includes("application/json") ? await cloned_response_v_10398780.json() : null;

let v_10398784_1 = json_response_v_10398781["data"];

let v_10448811_1 = [];
v_10398784_1.forEach((json_task) => {

let v_10458817_1 = json_task.action;

let v_10478838_1 = json_task.time;

let v_10468828_1 = json_task.client_name;
let v_10458813_1 = new AuthifyRecentActivitySeq2689(v_10458817_1, v_10478838_1, v_10468828_1);
v_10458813_1.setUniqFields();
if(v_10458813_1 != null){
v_10448811_1.push(v_10458813_1);
}
});


console.log("===========================",v_10398784_1);

return v_10448811_1;
}}
catch(e){
console.log("Error: ", e)
}
})();
}
all_dashboard_info_seq (_call_back = null, current_page) {
return (async()=>{
let request_url_method = "GET";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/getDashboardInfo");

let request_url_param = new URLSearchParams({"current_page":current_page});
request_url.search = request_url_param.toString();


let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}});
try{
if (response_) {
let cloned_response_v_10068540 = response_.clone();
let json_response_v_10068541 = cloned_response_v_10068540.headers.get("content-type")?.includes("application/json") ? await cloned_response_v_10068540.json() : null;

let v_10068544_1 = json_response_v_10068541["data"];

let v_10088563_1 = [];
v_10068544_1.forEach((json_task) => {

let v_10098569_1 = json_task.total_clients;

let v_10108580_1 = json_task.total_projects;

let v_10118590_1 = json_task.valid_tokens;

let v_10128600_1 = json_task.expired_tokens;
let v_10098565_1 = new AuthifyDashboardInfoSeq2653(v_10098569_1, v_10108580_1, v_10118590_1, v_10128600_1);
v_10098565_1.setUniqFields();
if(v_10098565_1 != null){
v_10088563_1.push(v_10098565_1);
}
});

console.log("fetched all info");

return v_10088563_1;
}}
catch(e){
console.log("Error: ", e)
}
})();
}
move_to_trash (_call_back = null, id) {
return (async()=>{
let request_url_method = "POST";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/deleteClient");

let request_url_param = new URLSearchParams({});
request_url.search = request_url_param.toString();

let request_url_attribute = JSON.stringify({"clientId":id});

let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}, body: request_url_attribute});
try{
if (response_) {

let element = document.getElementById("ui_authify1")
traverseAndExecute(element);

console.log("Entered for delete");

}}
catch(e){
console.log("Error: ", e)
}
})();
}
edit_client (_call_back = null, id, name, description) {
return (async()=>{
let request_url_method = "POST";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/editClient");

let request_url_param = new URLSearchParams({});
request_url.search = request_url_param.toString();

let request_url_attribute = JSON.stringify({"name":name,"description":description,"clientId":id});

let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}, body: request_url_attribute});
try{
if (response_) {

let v_8477519_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_8477523_1 = v_8477519_1.__uniq_id;
let v_8477523_1 = appContext.store.getState("ui_authify1." + ui_authify1_uniq_id_v_8477523_1 + ".current_client_index");
let v_8477509_1 = appContext.rootElement.querySelector(".ui.authify.widget_container");
let ui_authify1_uniq_id_v_8477513_1 = v_8477509_1.__uniq_id;
appContext.store.setState("ui_authify1." + ui_authify1_uniq_id_v_8477513_1 + ".current_client_index",v_8477523_1);

let element = document.getElementById("ui_authify1")
traverseAndExecute(element);

console.log("Client Edited");

}}
catch(e){
console.log("Error: ", e)
}
})();
}
all_log_seq (_call_back = null, current_page) {
return (async()=>{
let request_url_method = "GET";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/allLog");

let request_url_param = new URLSearchParams({"current_page":current_page});
request_url.search = request_url_param.toString();


let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}});
try{
if (response_) {
let cloned_response_v_7997272 = response_.clone();
let json_response_v_7997273 = cloned_response_v_7997272.headers.get("content-type")?.includes("application/json") ? await cloned_response_v_7997272.json() : null;

let v_7997276_1 = json_response_v_7997273["data"];

let v_8037296_1 = [];
v_7997276_1.forEach((json_task) => {

let v_8047302_1 = json_task.action;

let v_8077333_1 = json_task.time;

let v_8057313_1 = json_task.client_name;

let v_8067323_1 = json_task.project_name;
let v_8047298_1 = new AuthifyLogSeq2684(v_8047302_1, v_8077333_1, v_8057313_1, v_8067323_1);
v_8047298_1.setUniqFields();
if(v_8047298_1 != null){
v_8037296_1.push(v_8047298_1);
}
});

return v_8037296_1;
}}
catch(e){
console.log("Error: ", e)
}
})();
}
limited_log_seq (_call_back = null) {
let authify = this;


let v_275327971_1 = authify_?.log_seq;
authify_?.log_seqCB(_call_back);



authify_?.log_seqCB(_call_back);
appContext.state_tracker._initSubscription("limited_log_seq", authify.__log_seq_state_uniq_id, _call_back, this);

return v_275327971_1;
}
current_client_seq (_call_back = null, client_id) {
return (async()=>{
let request_url_method = "GET";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/getClient");

let request_url_param = new URLSearchParams({"clientId":client_id});
request_url.search = request_url_param.toString();


let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}});
try{
if (response_) {
let cloned_response_v_7286838 = response_.clone();
let json_response_v_7286839 = cloned_response_v_7286838.headers.get("content-type")?.includes("application/json") ? await cloned_response_v_7286838.json() : null;

let v_7286842_1 = json_response_v_7286839["data"];

let v_7306862_1 = [];
v_7286842_1.forEach((json_task) => {

let v_7316868_1 = json_task.id;

let v_7326879_1 = json_task.name;

let v_7336889_1 = json_task.description;

let v_7346899_1 = json_task.client_id;

let v_7356909_1 = json_task.client_secret;


let v_7376921_1 = [];
let v_7316864_1 = new AuthifyClientsSeq2666(v_7316868_1, v_7326879_1, v_7336889_1, v_7346899_1, v_7356909_1, 0, v_7376921_1);
v_7316864_1.setUniqFields();
if(v_7316864_1 != null){
v_7306862_1.push(v_7316864_1);
}
});

return v_7306862_1;
}}
catch(e){
console.log("Error: ", e)
}
})();
}
all_clients_seq (_call_back = null, current_page) {
return (async()=>{
let request_url_method = "GET";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/AllClients");

let request_url_param = new URLSearchParams({"current_page":current_page});
request_url.search = request_url_param.toString();


let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}});
try{
if (response_) {
let cloned_response_v_7076709 = response_.clone();
let json_response_v_7076710 = cloned_response_v_7076709.headers.get("content-type")?.includes("application/json") ? await cloned_response_v_7076709.json() : null;

let v_7076713_1 = json_response_v_7076710["data"];

let v_7116733_1 = [];
v_7076713_1.forEach((json_client) => {

let v_7126739_1 = json_client.id;

let v_7136750_1 = json_client.name;

let v_7146760_1 = json_client.description;

let v_7156770_1 = json_client.client_id;

let v_7166780_1 = json_client.client_secret;

let v_7176790_1 = json_client.project_count;

let v_7186799_1 = [];
let v_7126735_1 = new AuthifyClientsSeq2666(v_7126739_1, v_7136750_1, v_7146760_1, v_7156770_1, v_7166780_1, v_7176790_1, v_7186799_1);
v_7126735_1.setUniqFields();
if(v_7126735_1 != null){
v_7116733_1.push(v_7126735_1);
}
});

return v_7116733_1;
}}
catch(e){
console.log("Error: ", e)
}
})();
}
all_projects_seq (_call_back = null, client_id) {
return (async()=>{
let request_url_method = "GET";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/getAllProjects");

let request_url_param = new URLSearchParams({"clientId":client_id});
request_url.search = request_url_param.toString();


let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}});
try{
if (response_) {
let cloned_response_v_7727116 = response_.clone();
let json_response_v_7727117 = cloned_response_v_7727116.headers.get("content-type")?.includes("application/json") ? await cloned_response_v_7727116.json() : null;

let v_7727120_1 = json_response_v_7727117["data"];

let v_7767140_1 = [];
v_7727120_1.forEach((json_task) => {

let v_7777146_1 = json_task.project_id;

let v_7787157_1 = json_task.name;

let v_7797167_1 = json_task.description;

let v_7827197_1 = json_task.auto_regeneration;

let v_7807177_1 = json_task.access_token;

let v_7847217_1 = json_task.is_valid;

let v_7817187_1 = json_task.refresh_token;

let v_7837207_1 = json_task.created_time;

let v_7857227_1 = json_task.scopes;
let v_7777142_1 = new ClientsSeqProjectsSeq2673(v_7777146_1, v_7787157_1, v_7797167_1, v_7827197_1, v_7807177_1, v_7847217_1, v_7817187_1, v_7837207_1, v_7857227_1);
v_7777142_1.setUniqFields();
if(v_7777142_1 != null){
v_7767140_1.push(v_7777142_1);
}
});

return v_7767140_1;
}}
catch(e){
console.log("Error: ", e)
}
})();
}
current_project_seq (_call_back = null, project_id) {
return (async()=>{
let request_url_method = "GET";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/getProject");

let request_url_param = new URLSearchParams({"projectId":project_id});
request_url.search = request_url_param.toString();


let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}});
try{
if (response_) {
let cloned_response_v_7476960 = response_.clone();
let json_response_v_7476961 = cloned_response_v_7476960.headers.get("content-type")?.includes("application/json") ? await cloned_response_v_7476960.json() : null;

let v_7476964_1 = json_response_v_7476961["data"];

let v_7526984_1 = [];
v_7476964_1.forEach((json_task) => {

let v_7536990_1 = json_task.project_id;

let v_7547001_1 = json_task.name;

let v_7557011_1 = json_task.description;

let v_7587041_1 = json_task.auto_regeneration;

let v_7567021_1 = json_task.access_token;

let v_7607061_1 = json_task.is_valid;

let v_7577031_1 = json_task.refresh_token;

let v_7597051_1 = json_task.created_time;

let v_7617071_1 = json_task.scopes;
let v_7536986_1 = new ClientsSeqProjectsSeq2673(v_7536990_1, v_7547001_1, v_7557011_1, v_7587041_1, v_7567021_1, v_7607061_1, v_7577031_1, v_7597051_1, v_7617071_1);
v_7536986_1.setUniqFields();
if(v_7536986_1 != null){
v_7526984_1.push(v_7536986_1);
}
});

return v_7526984_1;
}}
catch(e){
console.log("Error: ", e)
}
})();
}
add_client (_call_back = null, id, name, description, client_id, client_secret, project_count) {
return (async()=>{
let request_url_method = "POST";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/addClient");

let request_url_param = new URLSearchParams({});
request_url.search = request_url_param.toString();

let request_url_attribute = JSON.stringify({"name":name,"description":description,"client_id":client_id,"client_secret":client_secret});

let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}, body: request_url_attribute});
try{
if (response_) {


console.log("added a client to the server!");

}}
catch(e){
console.log("Error: ", e)
}
})();
}
add_log (_call_back = null, action, time, client_name, project_name) {
let authify = this;
try {




let log_seq = appContext.manager.create("AuthifyLogSeq2684", action, time, client_name, project_name);
log_seq.setUniqFields();
appContext.manager.instances.set(log_seq.__id, log_seq);

log_seq.setParent(authify_);
authify_.log_seq.push(log_seq);
appContext.state_tracker.notify(authify_.__log_seq_state_uniq_id);

appContext.manager._save();

} catch (err) {

}




}
add_project (_call_back = null, name, description, auto_regeneration, access_token, refresh_token, created_time, scope, client_id, is_valid) {
return (async()=>{
let request_url_method = "POST";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/addProject");

let request_url_param = new URLSearchParams({});
request_url.search = request_url_param.toString();

let request_url_attribute = JSON.stringify({"name":name,"description":description,"scope":scope,"clientId":client_id,"autoRegeneration":auto_regeneration});

let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}, body: request_url_attribute});
try{
if (response_) {


console.log("Rest Ended");

}}
catch(e){
console.log("Error: ", e)
}
})();
}
destroy() {
// call all stored unsubscribers
for (const unsub of this._subscriptions) unsub();
if (this._all_project_seq_call_back) {
this._all_project_seq_call_back.clear();
}
}
}

class AuthifyDashboardInfoSeq2653{ // Line_Number: 2653
#authify;
#total_clients;
#total_projects;
#valid_tokens;
#expired_tokens;
#__total_clients_state_uniq_id;
#__total_projects_state_uniq_id;
#__valid_tokens_state_uniq_id;
#__expired_tokens_state_uniq_id;
#__id;

constructor(total_clients, total_projects, valid_tokens, expired_tokens){
this._subscriptionRegistry = new Map();   // key → { set, subscribed }
this._subscriptions = [];
this.#total_clients = total_clients;
this.#total_projects = total_projects;
this.#valid_tokens = valid_tokens;
this.#expired_tokens = expired_tokens;
this.#__total_clients_state_uniq_id= assignStateInstanceID();
this.#__total_projects_state_uniq_id= assignStateInstanceID();
this.#__valid_tokens_state_uniq_id= assignStateInstanceID();
this.#__expired_tokens_state_uniq_id= assignStateInstanceID();

this._renderQueue = appContext.renderQueue;
}
dynamic(){return []};
setParent(val){this.#authify = val;}
get authify(){return this.#authify;}
getParent(){return this.#authify;}
setUniqFields(){
this.#__id = Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}
set total_clients(val){this.#total_clients = val;}
set total_projects(val){this.#total_projects = val;}
set valid_tokens(val){this.#valid_tokens = val;}
set expired_tokens(val){this.#expired_tokens = val;}
get total_clients(){return this.#total_clients;}
get total_projects(){return this.#total_projects;}
get valid_tokens(){return this.#valid_tokens;}
get expired_tokens(){return this.#expired_tokens;}
total_clientsCB(_call_back = null){
appContext.state_tracker._initSubscription("total_clients", this.__total_clients_state_uniq_id, _call_back, this);
}
total_projectsCB(_call_back = null){
appContext.state_tracker._initSubscription("total_projects", this.__total_projects_state_uniq_id, _call_back, this);
}
valid_tokensCB(_call_back = null){
appContext.state_tracker._initSubscription("valid_tokens", this.__valid_tokens_state_uniq_id, _call_back, this);
}
expired_tokensCB(_call_back = null){
appContext.state_tracker._initSubscription("expired_tokens", this.__expired_tokens_state_uniq_id, _call_back, this);
}
set __total_clients_state_uniq_id(val){this.#__total_clients_state_uniq_id = val;}
set __total_projects_state_uniq_id(val){this.#__total_projects_state_uniq_id = val;}
set __valid_tokens_state_uniq_id(val){this.#__valid_tokens_state_uniq_id = val;}
set __expired_tokens_state_uniq_id(val){this.#__expired_tokens_state_uniq_id = val;}
get __total_clients_state_uniq_id(){return this.#__total_clients_state_uniq_id;}
get __total_projects_state_uniq_id(){return this.#__total_projects_state_uniq_id;}
get __valid_tokens_state_uniq_id(){return this.#__valid_tokens_state_uniq_id;}
get __expired_tokens_state_uniq_id(){return this.#__expired_tokens_state_uniq_id;}
set __id(val){this.#__id = val;}
get __id(){return this.#__id;}

toJSON() {
return{
total_clients: this.#total_clients,
total_projects: this.#total_projects,
valid_tokens: this.#valid_tokens,
expired_tokens: this.#expired_tokens,
__id : this.#__id
};
}
static fromJSON(json) {
const total_clients = json.total_clients;
const total_projects = json.total_projects;
const valid_tokens = json.valid_tokens;
const expired_tokens = json.expired_tokens;
const return_instance = new AuthifyDashboardInfoSeq2653(total_clients,total_projects,valid_tokens,expired_tokens);
return_instance.__id = json.__id;
return return_instance;
}

destroy() {
// call all stored unsubscribers
for (const unsub of this._subscriptions) unsub();
if (this._all_project_seq_call_back) {
this._all_project_seq_call_back.clear();
}
}
}

class AuthifyWeekActivitySeq2659{ // Line_Number: 2659
#authify;
#created;
#up_created;
#deleted;
#up_deleted;
#regenerated;
#up_regenerated;
#__created_state_uniq_id;
#__up_created_state_uniq_id;
#__deleted_state_uniq_id;
#__up_deleted_state_uniq_id;
#__regenerated_state_uniq_id;
#__up_regenerated_state_uniq_id;
#__id;

constructor(created, up_created, deleted, up_deleted, regenerated, up_regenerated){
this._subscriptionRegistry = new Map();   // key → { set, subscribed }
this._subscriptions = [];
this.#created = created;
this.#up_created = up_created;
this.#deleted = deleted;
this.#up_deleted = up_deleted;
this.#regenerated = regenerated;
this.#up_regenerated = up_regenerated;
this.#__created_state_uniq_id= assignStateInstanceID();
this.#__up_created_state_uniq_id= assignStateInstanceID();
this.#__deleted_state_uniq_id= assignStateInstanceID();
this.#__up_deleted_state_uniq_id= assignStateInstanceID();
this.#__regenerated_state_uniq_id= assignStateInstanceID();
this.#__up_regenerated_state_uniq_id= assignStateInstanceID();

this._renderQueue = appContext.renderQueue;
}
dynamic(){return []};
setParent(val){this.#authify = val;}
get authify(){return this.#authify;}
getParent(){return this.#authify;}
setUniqFields(){
this.#__id = Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}
set created(val){this.#created = val;}
set up_created(val){this.#up_created = val;}
set deleted(val){this.#deleted = val;}
set up_deleted(val){this.#up_deleted = val;}
set regenerated(val){this.#regenerated = val;}
set up_regenerated(val){this.#up_regenerated = val;}
get created(){return this.#created;}
get up_created(){return this.#up_created;}
get deleted(){return this.#deleted;}
get up_deleted(){return this.#up_deleted;}
get regenerated(){return this.#regenerated;}
get up_regenerated(){return this.#up_regenerated;}
createdCB(_call_back = null){
appContext.state_tracker._initSubscription("created", this.__created_state_uniq_id, _call_back, this);
}
up_createdCB(_call_back = null){
appContext.state_tracker._initSubscription("up_created", this.__up_created_state_uniq_id, _call_back, this);
}
deletedCB(_call_back = null){
appContext.state_tracker._initSubscription("deleted", this.__deleted_state_uniq_id, _call_back, this);
}
up_deletedCB(_call_back = null){
appContext.state_tracker._initSubscription("up_deleted", this.__up_deleted_state_uniq_id, _call_back, this);
}
regeneratedCB(_call_back = null){
appContext.state_tracker._initSubscription("regenerated", this.__regenerated_state_uniq_id, _call_back, this);
}
up_regeneratedCB(_call_back = null){
appContext.state_tracker._initSubscription("up_regenerated", this.__up_regenerated_state_uniq_id, _call_back, this);
}
set __created_state_uniq_id(val){this.#__created_state_uniq_id = val;}
set __up_created_state_uniq_id(val){this.#__up_created_state_uniq_id = val;}
set __deleted_state_uniq_id(val){this.#__deleted_state_uniq_id = val;}
set __up_deleted_state_uniq_id(val){this.#__up_deleted_state_uniq_id = val;}
set __regenerated_state_uniq_id(val){this.#__regenerated_state_uniq_id = val;}
set __up_regenerated_state_uniq_id(val){this.#__up_regenerated_state_uniq_id = val;}
get __created_state_uniq_id(){return this.#__created_state_uniq_id;}
get __up_created_state_uniq_id(){return this.#__up_created_state_uniq_id;}
get __deleted_state_uniq_id(){return this.#__deleted_state_uniq_id;}
get __up_deleted_state_uniq_id(){return this.#__up_deleted_state_uniq_id;}
get __regenerated_state_uniq_id(){return this.#__regenerated_state_uniq_id;}
get __up_regenerated_state_uniq_id(){return this.#__up_regenerated_state_uniq_id;}
set __id(val){this.#__id = val;}
get __id(){return this.#__id;}

toJSON() {
return{
created: this.#created,
up_created: this.#up_created,
deleted: this.#deleted,
up_deleted: this.#up_deleted,
regenerated: this.#regenerated,
up_regenerated: this.#up_regenerated,
__id : this.#__id
};
}
static fromJSON(json) {
const created = json.created;
const up_created = json.up_created;
const deleted = json.deleted;
const up_deleted = json.up_deleted;
const regenerated = json.regenerated;
const up_regenerated = json.up_regenerated;
const return_instance = new AuthifyWeekActivitySeq2659(created,up_created,deleted,up_deleted,regenerated,up_regenerated);
return_instance.__id = json.__id;
return return_instance;
}

destroy() {
// call all stored unsubscribers
for (const unsub of this._subscriptions) unsub();
if (this._all_project_seq_call_back) {
this._all_project_seq_call_back.clear();
}
}
}

class AuthifyClientsSeq2666{ // Line_Number: 2666
#authify;
#id;
#name;
#description;
#client_id;
#client_secret;
#project_count;
#projects_seq;
#__id_state_uniq_id;
#__name_state_uniq_id;
#__description_state_uniq_id;
#__client_id_state_uniq_id;
#__client_secret_state_uniq_id;
#__project_count_state_uniq_id;
#__projects_seq_state_uniq_id;
#__id;

constructor(id, name, description, client_id, client_secret, project_count, projects_seq){
this._subscriptionRegistry = new Map();   // key → { set, subscribed }
this._subscriptions = [];
this.#id = id;
this.#name = name;
this.#description = description;
this.#client_id = client_id;
this.#client_secret = client_secret;
this.#project_count = project_count;
this.#projects_seq = projects_seq;
this.#__id_state_uniq_id= assignStateInstanceID();
this.#__name_state_uniq_id= assignStateInstanceID();
this.#__description_state_uniq_id= assignStateInstanceID();
this.#__client_id_state_uniq_id= assignStateInstanceID();
this.#__client_secret_state_uniq_id= assignStateInstanceID();
this.#__project_count_state_uniq_id= assignStateInstanceID();
this.#__projects_seq_state_uniq_id= assignStateInstanceID();

this._renderQueue = appContext.renderQueue;
}
dynamic(){return ["projects_seq"]};
setParent(val){this.#authify = val;}
get authify(){return this.#authify;}
getParent(){return this.#authify;}
setUniqFields(){
this.#__id = Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}
set id(val){this.#id = val;}
set name(val){this.#name = val;}
set description(val){this.#description = val;}
set client_id(val){this.#client_id = val;}
set client_secret(val){this.#client_secret = val;}
set project_count(val){this.#project_count = val;}
set projects_seq(val){this.#projects_seq = val;}
get id(){return this.#id;}
get name(){return this.#name;}
get description(){return this.#description;}
get client_id(){return this.#client_id;}
get client_secret(){return this.#client_secret;}
get project_count(){return this.#project_count;}
get projects_seq(){return this.#projects_seq;}
idCB(_call_back = null){
appContext.state_tracker._initSubscription("id", this.__id_state_uniq_id, _call_back, this);
}
nameCB(_call_back = null){
appContext.state_tracker._initSubscription("name", this.__name_state_uniq_id, _call_back, this);
}
descriptionCB(_call_back = null){
appContext.state_tracker._initSubscription("description", this.__description_state_uniq_id, _call_back, this);
}
client_idCB(_call_back = null){
appContext.state_tracker._initSubscription("client_id", this.__client_id_state_uniq_id, _call_back, this);
}
client_secretCB(_call_back = null){
appContext.state_tracker._initSubscription("client_secret", this.__client_secret_state_uniq_id, _call_back, this);
}
project_countCB(_call_back = null){
appContext.state_tracker._initSubscription("project_count", this.__project_count_state_uniq_id, _call_back, this);
}
projects_seqCB(_call_back = null){
appContext.state_tracker._initSubscription("projects_seq", this.__projects_seq_state_uniq_id, _call_back, this);
}
set __id_state_uniq_id(val){this.#__id_state_uniq_id = val;}
set __name_state_uniq_id(val){this.#__name_state_uniq_id = val;}
set __description_state_uniq_id(val){this.#__description_state_uniq_id = val;}
set __client_id_state_uniq_id(val){this.#__client_id_state_uniq_id = val;}
set __client_secret_state_uniq_id(val){this.#__client_secret_state_uniq_id = val;}
set __project_count_state_uniq_id(val){this.#__project_count_state_uniq_id = val;}
set __projects_seq_state_uniq_id(val){this.#__projects_seq_state_uniq_id = val;}
get __id_state_uniq_id(){return this.#__id_state_uniq_id;}
get __name_state_uniq_id(){return this.#__name_state_uniq_id;}
get __description_state_uniq_id(){return this.#__description_state_uniq_id;}
get __client_id_state_uniq_id(){return this.#__client_id_state_uniq_id;}
get __client_secret_state_uniq_id(){return this.#__client_secret_state_uniq_id;}
get __project_count_state_uniq_id(){return this.#__project_count_state_uniq_id;}
get __projects_seq_state_uniq_id(){return this.#__projects_seq_state_uniq_id;}
set __id(val){this.#__id = val;}
get __id(){return this.#__id;}

toJSON() {
return{
id: this.#id,
name: this.#name,
description: this.#description,
client_id: this.#client_id,
client_secret: this.#client_secret,
project_count: this.#project_count,
projects_seq: this.#projects_seq?.map(element => element.toJSON()),
__id : this.#__id
};
}
static fromJSON(json) {
const id = json.id;
const name = json.name;
const description = json.description;
const client_id = json.client_id;
const client_secret = json.client_secret;
const project_count = json.project_count;
const projects_seq = json.projects_seq.map(item => ClientsSeqProjectsSeq2673.fromJSON(item));
const return_instance = new AuthifyClientsSeq2666(id,name,description,client_id,client_secret,project_count,projects_seq);
return_instance.__id = json.__id;
return return_instance;
}

destroy() {
// call all stored unsubscribers
for (const unsub of this._subscriptions) unsub();
if (this._all_project_seq_call_back) {
this._all_project_seq_call_back.clear();
}
}
}

class AuthifyLogSeq2684{ // Line_Number: 2684
#authify;
#action;
#time;
#client_name;
#project_name;
#__action_state_uniq_id;
#__time_state_uniq_id;
#__client_name_state_uniq_id;
#__project_name_state_uniq_id;
#__id;

constructor(action, time, client_name, project_name){
this._subscriptionRegistry = new Map();   // key → { set, subscribed }
this._subscriptions = [];
this.#action = action;
this.#time = time;
this.#client_name = client_name;
this.#project_name = project_name;
this.#__action_state_uniq_id= assignStateInstanceID();
this.#__time_state_uniq_id= assignStateInstanceID();
this.#__client_name_state_uniq_id= assignStateInstanceID();
this.#__project_name_state_uniq_id= assignStateInstanceID();

this._renderQueue = appContext.renderQueue;
}
dynamic(){return []};
setParent(val){this.#authify = val;}
get authify(){return this.#authify;}
getParent(){return this.#authify;}
setUniqFields(){
this.#__id = Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}
set action(val){this.#action = val;}
set time(val){this.#time = val;}
set client_name(val){this.#client_name = val;}
set project_name(val){this.#project_name = val;}
get action(){return this.#action;}
get time(){return this.#time;}
get client_name(){return this.#client_name;}
get project_name(){return this.#project_name;}
actionCB(_call_back = null){
appContext.state_tracker._initSubscription("action", this.__action_state_uniq_id, _call_back, this);
}
timeCB(_call_back = null){
appContext.state_tracker._initSubscription("time", this.__time_state_uniq_id, _call_back, this);
}
client_nameCB(_call_back = null){
appContext.state_tracker._initSubscription("client_name", this.__client_name_state_uniq_id, _call_back, this);
}
project_nameCB(_call_back = null){
appContext.state_tracker._initSubscription("project_name", this.__project_name_state_uniq_id, _call_back, this);
}
set __action_state_uniq_id(val){this.#__action_state_uniq_id = val;}
set __time_state_uniq_id(val){this.#__time_state_uniq_id = val;}
set __client_name_state_uniq_id(val){this.#__client_name_state_uniq_id = val;}
set __project_name_state_uniq_id(val){this.#__project_name_state_uniq_id = val;}
get __action_state_uniq_id(){return this.#__action_state_uniq_id;}
get __time_state_uniq_id(){return this.#__time_state_uniq_id;}
get __client_name_state_uniq_id(){return this.#__client_name_state_uniq_id;}
get __project_name_state_uniq_id(){return this.#__project_name_state_uniq_id;}
set __id(val){this.#__id = val;}
get __id(){return this.#__id;}

toJSON() {
return{
action: this.#action,
time: this.#time,
client_name: this.#client_name,
project_name: this.#project_name,
__id : this.#__id
};
}
static fromJSON(json) {
const action = json.action;
const time = json.time;
const client_name = json.client_name;
const project_name = json.project_name;
const return_instance = new AuthifyLogSeq2684(action,time,client_name,project_name);
return_instance.__id = json.__id;
return return_instance;
}

destroy() {
// call all stored unsubscribers
for (const unsub of this._subscriptions) unsub();
if (this._all_project_seq_call_back) {
this._all_project_seq_call_back.clear();
}
}
}

class AuthifyRecentActivitySeq2689{ // Line_Number: 2689
#authify;
#action;
#time;
#details;
#__action_state_uniq_id;
#__time_state_uniq_id;
#__details_state_uniq_id;
#__id;

constructor(action, time, details){
this._subscriptionRegistry = new Map();   // key → { set, subscribed }
this._subscriptions = [];
this.#action = action;
this.#time = time;
this.#details = details;
this.#__action_state_uniq_id= assignStateInstanceID();
this.#__time_state_uniq_id= assignStateInstanceID();
this.#__details_state_uniq_id= assignStateInstanceID();

this._renderQueue = appContext.renderQueue;
}
dynamic(){return []};
setParent(val){this.#authify = val;}
get authify(){return this.#authify;}
getParent(){return this.#authify;}
setUniqFields(){
this.#__id = Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}
set action(val){this.#action = val;}
set time(val){this.#time = val;}
set details(val){this.#details = val;}
get action(){return this.#action;}
get time(){return this.#time;}
get details(){return this.#details;}
actionCB(_call_back = null){
appContext.state_tracker._initSubscription("action", this.__action_state_uniq_id, _call_back, this);
}
timeCB(_call_back = null){
appContext.state_tracker._initSubscription("time", this.__time_state_uniq_id, _call_back, this);
}
detailsCB(_call_back = null){
appContext.state_tracker._initSubscription("details", this.__details_state_uniq_id, _call_back, this);
}
set __action_state_uniq_id(val){this.#__action_state_uniq_id = val;}
set __time_state_uniq_id(val){this.#__time_state_uniq_id = val;}
set __details_state_uniq_id(val){this.#__details_state_uniq_id = val;}
get __action_state_uniq_id(){return this.#__action_state_uniq_id;}
get __time_state_uniq_id(){return this.#__time_state_uniq_id;}
get __details_state_uniq_id(){return this.#__details_state_uniq_id;}
set __id(val){this.#__id = val;}
get __id(){return this.#__id;}

toJSON() {
return{
action: this.#action,
time: this.#time,
details: this.#details,
__id : this.#__id
};
}
static fromJSON(json) {
const action = json.action;
const time = json.time;
const details = json.details;
const return_instance = new AuthifyRecentActivitySeq2689(action,time,details);
return_instance.__id = json.__id;
return return_instance;
}

destroy() {
// call all stored unsubscribers
for (const unsub of this._subscriptions) unsub();
if (this._all_project_seq_call_back) {
this._all_project_seq_call_back.clear();
}
}
}

class AuthifySampleSeq2696{ // Line_Number: 2696
#authify;
#client_trash_seq;
#__client_trash_seq_state_uniq_id;
#__id;

constructor(client_trash_seq){
this._subscriptionRegistry = new Map();   // key → { set, subscribed }
this._subscriptions = [];
this.#client_trash_seq = client_trash_seq;
this.#__client_trash_seq_state_uniq_id= assignStateInstanceID();

this._renderQueue = appContext.renderQueue;
}
dynamic(){return ["client_trash_seq"]};
setParent(val){this.#authify = val;}
get authify(){return this.#authify;}
getParent(){return this.#authify;}
setUniqFields(){
this.#__id = Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}
set client_trash_seq(val){this.#client_trash_seq = val;}
get client_trash_seq(){return this.#client_trash_seq;}
client_trash_seqCB(_call_back = null){
appContext.state_tracker._initSubscription("client_trash_seq", this.__client_trash_seq_state_uniq_id, _call_back, this);
}
set __client_trash_seq_state_uniq_id(val){this.#__client_trash_seq_state_uniq_id = val;}
get __client_trash_seq_state_uniq_id(){return this.#__client_trash_seq_state_uniq_id;}
set __id(val){this.#__id = val;}
get __id(){return this.#__id;}

toJSON() {
return{
client_trash_seq: this.#client_trash_seq?.map(element => element.toJSON()),
__id : this.#__id
};
}
static fromJSON(json) {
const client_trash_seq = json.client_trash_seq.map(item => SampleSeqClientTrashSeq2697.fromJSON(item));
const return_instance = new AuthifySampleSeq2696(client_trash_seq);
return_instance.__id = json.__id;
return return_instance;
}
all_deleted_clients_seq (_call_back = null) {
let sample_seq = this;


let v_270627603_1 = sample_seq?.client_trash_seq;
sample_seq?.client_trash_seqCB(_call_back);



sample_seq?.client_trash_seqCB(_call_back);
appContext.state_tracker._initSubscription("all_deleted_clients_seq", sample_seq.__client_trash_seq_state_uniq_id, _call_back, this);

return v_270627603_1;
}
destroy() {
// call all stored unsubscribers
for (const unsub of this._subscriptions) unsub();
if (this._all_project_seq_call_back) {
this._all_project_seq_call_back.clear();
}
}
}

class AuthifyProjectSeq2708{ // Line_Number: 2708
#authify;
#project_trash_seq;
#__project_trash_seq_state_uniq_id;
#__id;

constructor(project_trash_seq){
this._subscriptionRegistry = new Map();   // key → { set, subscribed }
this._subscriptions = [];
this.#project_trash_seq = project_trash_seq;
this.#__project_trash_seq_state_uniq_id= assignStateInstanceID();

this._renderQueue = appContext.renderQueue;
}
dynamic(){return ["project_trash_seq"]};
setParent(val){this.#authify = val;}
get authify(){return this.#authify;}
getParent(){return this.#authify;}
setUniqFields(){
this.#__id = Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}
set project_trash_seq(val){this.#project_trash_seq = val;}
get project_trash_seq(){return this.#project_trash_seq;}
project_trash_seqCB(_call_back = null){
appContext.state_tracker._initSubscription("project_trash_seq", this.__project_trash_seq_state_uniq_id, _call_back, this);
}
set __project_trash_seq_state_uniq_id(val){this.#__project_trash_seq_state_uniq_id = val;}
get __project_trash_seq_state_uniq_id(){return this.#__project_trash_seq_state_uniq_id;}
set __id(val){this.#__id = val;}
get __id(){return this.#__id;}

toJSON() {
return{
project_trash_seq: this.#project_trash_seq?.map(element => element.toJSON()),
__id : this.#__id
};
}
static fromJSON(json) {
const project_trash_seq = json.project_trash_seq.map(item => ProjectSeqProjectTrashSeq2709.fromJSON(item));
const return_instance = new AuthifyProjectSeq2708(project_trash_seq);
return_instance.__id = json.__id;
return return_instance;
}
all_deleted_projects_seq (_call_back = null) {
let project_seq = this;


let v_271827672_1 = project_seq?.project_trash_seq;
project_seq?.project_trash_seqCB(_call_back);



project_seq?.project_trash_seqCB(_call_back);
appContext.state_tracker._initSubscription("all_deleted_projects_seq", project_seq.__project_trash_seq_state_uniq_id, _call_back, this);

return v_271827672_1;
}
destroy() {
// call all stored unsubscribers
for (const unsub of this._subscriptions) unsub();
if (this._all_project_seq_call_back) {
this._all_project_seq_call_back.clear();
}
}
}

class ClientsSeqProjectsSeq2673{ // Line_Number: 2673
#clients_seq;
#project_id;
#name;
#description;
#auto_regeneration;
#access_token;
#is_valid;
#refresh_token;
#created_time;
#scopes;
#__project_id_state_uniq_id;
#__name_state_uniq_id;
#__description_state_uniq_id;
#__auto_regeneration_state_uniq_id;
#__access_token_state_uniq_id;
#__is_valid_state_uniq_id;
#__refresh_token_state_uniq_id;
#__created_time_state_uniq_id;
#__scopes_state_uniq_id;
#__id;

constructor(project_id, name, description, auto_regeneration, access_token, is_valid, refresh_token, created_time, scopes){
this._subscriptionRegistry = new Map();   // key → { set, subscribed }
this._subscriptions = [];
this.#project_id = project_id;
this.#name = name;
this.#description = description;
this.#auto_regeneration = auto_regeneration;
this.#access_token = access_token;
this.#is_valid = is_valid;
this.#refresh_token = refresh_token;
this.#created_time = created_time;
this.#scopes = scopes;
this.#__project_id_state_uniq_id= assignStateInstanceID();
this.#__name_state_uniq_id= assignStateInstanceID();
this.#__description_state_uniq_id= assignStateInstanceID();
this.#__auto_regeneration_state_uniq_id= assignStateInstanceID();
this.#__access_token_state_uniq_id= assignStateInstanceID();
this.#__is_valid_state_uniq_id= assignStateInstanceID();
this.#__refresh_token_state_uniq_id= assignStateInstanceID();
this.#__created_time_state_uniq_id= assignStateInstanceID();
this.#__scopes_state_uniq_id= assignStateInstanceID();

this._renderQueue = appContext.renderQueue;
}
dynamic(){return []};
setParent(val){this.#clients_seq = val;}
get clients_seq(){return this.#clients_seq;}
getParent(){return this.#clients_seq;}
setUniqFields(){
this.#__id = Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}
set project_id(val){this.#project_id = val;}
set name(val){this.#name = val;}
set description(val){this.#description = val;}
set auto_regeneration(val){this.#auto_regeneration = val;}
set access_token(val){this.#access_token = val;}
set is_valid(val){this.#is_valid = val;}
set refresh_token(val){this.#refresh_token = val;}
set created_time(val){this.#created_time = val;}
set scopes(val){this.#scopes = val;}
get project_id(){return this.#project_id;}
get name(){return this.#name;}
get description(){return this.#description;}
get auto_regeneration(){return this.#auto_regeneration;}
get access_token(){return this.#access_token;}
get is_valid(){return this.#is_valid;}
get refresh_token(){return this.#refresh_token;}
get created_time(){return this.#created_time;}
get scopes(){return this.#scopes;}
project_idCB(_call_back = null){
appContext.state_tracker._initSubscription("project_id", this.__project_id_state_uniq_id, _call_back, this);
}
nameCB(_call_back = null){
appContext.state_tracker._initSubscription("name", this.__name_state_uniq_id, _call_back, this);
}
descriptionCB(_call_back = null){
appContext.state_tracker._initSubscription("description", this.__description_state_uniq_id, _call_back, this);
}
auto_regenerationCB(_call_back = null){
appContext.state_tracker._initSubscription("auto_regeneration", this.__auto_regeneration_state_uniq_id, _call_back, this);
}
access_tokenCB(_call_back = null){
appContext.state_tracker._initSubscription("access_token", this.__access_token_state_uniq_id, _call_back, this);
}
is_validCB(_call_back = null){
appContext.state_tracker._initSubscription("is_valid", this.__is_valid_state_uniq_id, _call_back, this);
}
refresh_tokenCB(_call_back = null){
appContext.state_tracker._initSubscription("refresh_token", this.__refresh_token_state_uniq_id, _call_back, this);
}
created_timeCB(_call_back = null){
appContext.state_tracker._initSubscription("created_time", this.__created_time_state_uniq_id, _call_back, this);
}
scopesCB(_call_back = null){
appContext.state_tracker._initSubscription("scopes", this.__scopes_state_uniq_id, _call_back, this);
}
set __project_id_state_uniq_id(val){this.#__project_id_state_uniq_id = val;}
set __name_state_uniq_id(val){this.#__name_state_uniq_id = val;}
set __description_state_uniq_id(val){this.#__description_state_uniq_id = val;}
set __auto_regeneration_state_uniq_id(val){this.#__auto_regeneration_state_uniq_id = val;}
set __access_token_state_uniq_id(val){this.#__access_token_state_uniq_id = val;}
set __is_valid_state_uniq_id(val){this.#__is_valid_state_uniq_id = val;}
set __refresh_token_state_uniq_id(val){this.#__refresh_token_state_uniq_id = val;}
set __created_time_state_uniq_id(val){this.#__created_time_state_uniq_id = val;}
set __scopes_state_uniq_id(val){this.#__scopes_state_uniq_id = val;}
get __project_id_state_uniq_id(){return this.#__project_id_state_uniq_id;}
get __name_state_uniq_id(){return this.#__name_state_uniq_id;}
get __description_state_uniq_id(){return this.#__description_state_uniq_id;}
get __auto_regeneration_state_uniq_id(){return this.#__auto_regeneration_state_uniq_id;}
get __access_token_state_uniq_id(){return this.#__access_token_state_uniq_id;}
get __is_valid_state_uniq_id(){return this.#__is_valid_state_uniq_id;}
get __refresh_token_state_uniq_id(){return this.#__refresh_token_state_uniq_id;}
get __created_time_state_uniq_id(){return this.#__created_time_state_uniq_id;}
get __scopes_state_uniq_id(){return this.#__scopes_state_uniq_id;}
set __id(val){this.#__id = val;}
get __id(){return this.#__id;}

toJSON() {
return{
project_id: this.#project_id,
name: this.#name,
description: this.#description,
auto_regeneration: this.#auto_regeneration,
access_token: this.#access_token,
is_valid: this.#is_valid,
refresh_token: this.#refresh_token,
created_time: this.#created_time,
scopes: this.#scopes,
__id : this.#__id
};
}
static fromJSON(json) {
const project_id = json.project_id;
const name = json.name;
const description = json.description;
const auto_regeneration = json.auto_regeneration;
const access_token = json.access_token;
const is_valid = json.is_valid;
const refresh_token = json.refresh_token;
const created_time = json.created_time;
const scopes = json.scopes;
const return_instance = new ClientsSeqProjectsSeq2673(project_id,name,description,auto_regeneration,access_token,is_valid,refresh_token,created_time,scopes);
return_instance.__id = json.__id;
return return_instance;
}

destroy() {
// call all stored unsubscribers
for (const unsub of this._subscriptions) unsub();
if (this._all_project_seq_call_back) {
this._all_project_seq_call_back.clear();
}
}
}

class SampleSeqClientTrashSeq2697{ // Line_Number: 2697
#sample_seq;
#id;
#name;
#client_id;
#deleted_date;
#__id_state_uniq_id;
#__name_state_uniq_id;
#__client_id_state_uniq_id;
#__deleted_date_state_uniq_id;
#__id;

constructor(id, name, client_id, deleted_date){
this._subscriptionRegistry = new Map();   // key → { set, subscribed }
this._subscriptions = [];
this.#id = id;
this.#name = name;
this.#client_id = client_id;
this.#deleted_date = deleted_date;
this.#__id_state_uniq_id= assignStateInstanceID();
this.#__name_state_uniq_id= assignStateInstanceID();
this.#__client_id_state_uniq_id= assignStateInstanceID();
this.#__deleted_date_state_uniq_id= assignStateInstanceID();

this._renderQueue = appContext.renderQueue;
}
dynamic(){return []};
setParent(val){this.#sample_seq = val;}
get sample_seq(){return this.#sample_seq;}
getParent(){return this.#sample_seq;}
setUniqFields(){
this.#__id = Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}
set id(val){this.#id = val;}
set name(val){this.#name = val;}
set client_id(val){this.#client_id = val;}
set deleted_date(val){this.#deleted_date = val;}
get id(){return this.#id;}
get name(){return this.#name;}
get client_id(){return this.#client_id;}
get deleted_date(){return this.#deleted_date;}
idCB(_call_back = null){
appContext.state_tracker._initSubscription("id", this.__id_state_uniq_id, _call_back, this);
}
nameCB(_call_back = null){
appContext.state_tracker._initSubscription("name", this.__name_state_uniq_id, _call_back, this);
}
client_idCB(_call_back = null){
appContext.state_tracker._initSubscription("client_id", this.__client_id_state_uniq_id, _call_back, this);
}
deleted_dateCB(_call_back = null){
appContext.state_tracker._initSubscription("deleted_date", this.__deleted_date_state_uniq_id, _call_back, this);
}
set __id_state_uniq_id(val){this.#__id_state_uniq_id = val;}
set __name_state_uniq_id(val){this.#__name_state_uniq_id = val;}
set __client_id_state_uniq_id(val){this.#__client_id_state_uniq_id = val;}
set __deleted_date_state_uniq_id(val){this.#__deleted_date_state_uniq_id = val;}
get __id_state_uniq_id(){return this.#__id_state_uniq_id;}
get __name_state_uniq_id(){return this.#__name_state_uniq_id;}
get __client_id_state_uniq_id(){return this.#__client_id_state_uniq_id;}
get __deleted_date_state_uniq_id(){return this.#__deleted_date_state_uniq_id;}
set __id(val){this.#__id = val;}
get __id(){return this.#__id;}

toJSON() {
return{
id: this.#id,
name: this.#name,
client_id: this.#client_id,
deleted_date: this.#deleted_date,
__id : this.#__id
};
}
static fromJSON(json) {
const id = json.id;
const name = json.name;
const client_id = json.client_id;
const deleted_date = json.deleted_date;
const return_instance = new SampleSeqClientTrashSeq2697(id,name,client_id,deleted_date);
return_instance.__id = json.__id;
return return_instance;
}
delete_client (_call_back = null, id) {
return (async()=>{
let request_url_method = "POST";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/permanentlyDeleteClient");

let request_url_param = new URLSearchParams({});
request_url.search = request_url_param.toString();

let request_url_attribute = JSON.stringify({"id":id});

let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}, body: request_url_attribute});
try{
if (response_) {

let element = document.getElementById("ui_authify1")
traverseAndExecute(element);

console.log("deleted===");

}}
catch(e){
console.log("Error: ", e)
}
})();
}
restore_client (_call_back = null, id) {
return (async()=>{
let request_url_method = "POST";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/restoreClient");

let request_url_param = new URLSearchParams({});
request_url.search = request_url_param.toString();

let request_url_attribute = JSON.stringify({"id":id});

let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}, body: request_url_attribute});
try{
if (response_) {

let element = document.getElementById("ui_authify1")
traverseAndExecute(element);

console.log("restore===");

}}
catch(e){
console.log("Error: ", e)
}
})();
}
destroy() {
// call all stored unsubscribers
for (const unsub of this._subscriptions) unsub();
if (this._all_project_seq_call_back) {
this._all_project_seq_call_back.clear();
}
}
}

class ProjectSeqProjectTrashSeq2709{ // Line_Number: 2709
#project_seq;
#id;
#name;
#project_id;
#deleted_date;
#description;
#__id_state_uniq_id;
#__name_state_uniq_id;
#__project_id_state_uniq_id;
#__deleted_date_state_uniq_id;
#__description_state_uniq_id;
#__id;

constructor(id, name, project_id, deleted_date, description){
this._subscriptionRegistry = new Map();   // key → { set, subscribed }
this._subscriptions = [];
this.#id = id;
this.#name = name;
this.#project_id = project_id;
this.#deleted_date = deleted_date;
this.#description = description;
this.#__id_state_uniq_id= assignStateInstanceID();
this.#__name_state_uniq_id= assignStateInstanceID();
this.#__project_id_state_uniq_id= assignStateInstanceID();
this.#__deleted_date_state_uniq_id= assignStateInstanceID();
this.#__description_state_uniq_id= assignStateInstanceID();

this._renderQueue = appContext.renderQueue;
}
dynamic(){return []};
setParent(val){this.#project_seq = val;}
get project_seq(){return this.#project_seq;}
getParent(){return this.#project_seq;}
setUniqFields(){
this.#__id = Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}
set id(val){this.#id = val;}
set name(val){this.#name = val;}
set project_id(val){this.#project_id = val;}
set deleted_date(val){this.#deleted_date = val;}
set description(val){this.#description = val;}
get id(){return this.#id;}
get name(){return this.#name;}
get project_id(){return this.#project_id;}
get deleted_date(){return this.#deleted_date;}
get description(){return this.#description;}
idCB(_call_back = null){
appContext.state_tracker._initSubscription("id", this.__id_state_uniq_id, _call_back, this);
}
nameCB(_call_back = null){
appContext.state_tracker._initSubscription("name", this.__name_state_uniq_id, _call_back, this);
}
project_idCB(_call_back = null){
appContext.state_tracker._initSubscription("project_id", this.__project_id_state_uniq_id, _call_back, this);
}
deleted_dateCB(_call_back = null){
appContext.state_tracker._initSubscription("deleted_date", this.__deleted_date_state_uniq_id, _call_back, this);
}
descriptionCB(_call_back = null){
appContext.state_tracker._initSubscription("description", this.__description_state_uniq_id, _call_back, this);
}
set __id_state_uniq_id(val){this.#__id_state_uniq_id = val;}
set __name_state_uniq_id(val){this.#__name_state_uniq_id = val;}
set __project_id_state_uniq_id(val){this.#__project_id_state_uniq_id = val;}
set __deleted_date_state_uniq_id(val){this.#__deleted_date_state_uniq_id = val;}
set __description_state_uniq_id(val){this.#__description_state_uniq_id = val;}
get __id_state_uniq_id(){return this.#__id_state_uniq_id;}
get __name_state_uniq_id(){return this.#__name_state_uniq_id;}
get __project_id_state_uniq_id(){return this.#__project_id_state_uniq_id;}
get __deleted_date_state_uniq_id(){return this.#__deleted_date_state_uniq_id;}
get __description_state_uniq_id(){return this.#__description_state_uniq_id;}
set __id(val){this.#__id = val;}
get __id(){return this.#__id;}

toJSON() {
return{
id: this.#id,
name: this.#name,
project_id: this.#project_id,
deleted_date: this.#deleted_date,
description: this.#description,
__id : this.#__id
};
}
static fromJSON(json) {
const id = json.id;
const name = json.name;
const project_id = json.project_id;
const deleted_date = json.deleted_date;
const description = json.description;
const return_instance = new ProjectSeqProjectTrashSeq2709(id,name,project_id,deleted_date,description);
return_instance.__id = json.__id;
return return_instance;
}
delete_project (_call_back = null, id) {
return (async()=>{
let request_url_method = "POST";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/permanentlyDeleteProject");

let request_url_param = new URLSearchParams({});
request_url.search = request_url_param.toString();

let request_url_attribute = JSON.stringify({"id":id});

let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}, body: request_url_attribute});
try{
if (response_) {

let element = document.getElementById("ui_authify1")
traverseAndExecute(element);

console.log("deleted===");

}}
catch(e){
console.log("Error: ", e)
}
})();
}
restore_project (_call_back = null, id, project_id) {
return (async()=>{
let request_url_method = "POST";
let request_url_content_type_rhs = 'application/json';

let request_url = new URL("http://localhost:2507/restoreProject");

let request_url_param = new URLSearchParams({});
request_url.search = request_url_param.toString();

let request_url_attribute = JSON.stringify({"client_id":id,"project_id":project_id});

let additional_header = {};
const response_ = await fetch(request_url, {method: request_url_method, headers: {'Content-Type': request_url_content_type_rhs, ...additional_header}, body: request_url_attribute});
try{
if (response_) {

let element = document.getElementById("ui_authify1")
traverseAndExecute(element);

console.log("restore project");

}}
catch(e){
console.log("Error: ", e)
}
})();
}
destroy() {
// call all stored unsubscribers
for (const unsub of this._subscriptions) unsub();
if (this._all_project_seq_call_back) {
this._all_project_seq_call_back.clear();
}
}
}
const classMap = {Authify2652,AuthifyDashboardInfoSeq2653,AuthifyWeekActivitySeq2659,AuthifyClientsSeq2666,AuthifyLogSeq2684,AuthifyRecentActivitySeq2689,AuthifySampleSeq2696,AuthifyProjectSeq2708,ClientsSeqProjectsSeq2673,SampleSeqClientTrashSeq2697,ProjectSeqProjectTrashSeq2709};
let _globalInstanceID = 1;
let _globalStateInstanceID = 1;
class AppContext {
constructor() {
this.rootStyles_ = getComputedStyle(document.documentElement);
this.rootElement = document.querySelector('body');
this._cache_images_ = true;
this._layered_elements_ = [];
this._stacking_order_ = [];
this._zoom_factor_ = 1;
this.loadedFonts  = new Set();
this._skeleton_containers_ = new Set([]);
// Utils Global Variables
this.store = new Store();
this.renderQueue = new RenderQueue();
this.instances = new WeakMap();
this.state_tracker = new PubSubTracker();
this.segments = new Map();
this.manager = new InstanceManager(this.state_tracker, classMap, "app_root");
// Auto-cleanup
this._observeDOM();
this.last_clicked = undefined;
this._installGlobalOffClick();
this.keyboard = new KeyboardUtils();


}
_installGlobalOffClick() {
if (this._offClickInstalled) return;
document.addEventListener("click", (e) => {
if (this.last_clicked) {
if (!this.last_clicked._el.contains(e.target)) {
this.last_clicked._onMouseOffClick?.();
}}
this.last_clicked = undefined;
});
this._offClickInstalled = true;
}
// Need to Revisit 
// setLastClicked(element) {
// this.last_clicked?._onMouseOffClick?.();
// this.last_clicked = this.last_clicked !== element ? element : undefined;
// return element;
// }
setLastClicked(element) {
// Only clean up when switching to a DIFFERENT element
if (this.last_clicked && this.last_clicked !== element) {
this.last_clicked._onMouseOffClick?.();
}
// Toggle off if same element, otherwise switch
this.last_clicked = element;
return element;
}
register(el, instance) {
this.instances.set(el, instance);
}
_observeDOM() {
const observer = new MutationObserver((mutations) => {
for (const mutation of mutations) {
for (const removedNode of mutation.removedNodes) {
if (removedNode instanceof Element) {
this._cleanupNode(removedNode);
removedNode.querySelectorAll('*').forEach(child => {
this._cleanupNode(child);
});
}}
}});
observer.observe(document.body, { childList: true, subtree: true });
}
// helper method
_cleanupNode(node) {
const instance = this.instances.get(node);
if (instance && typeof instance.destroy === 'function') {
instance.destroy(); // unsubscribe, remove listeners, etc
}
this.instances.delete(node);
}
constants_i18n = {}
}
// Create a single instance in global scope
const appContext = new AppContext();


function main(){
let root_instances = appContext.manager.load();
if (root_instances && root_instances.size > 0) {
authify_ = [...root_instances.values()]
.find(i => i.constructor.name === "Authify2652");
setContainerRecursively(authify_, authify_.dynamic());

}else{
try {

let v_280528279_1 = [];

let v_280428275_1 = [];

let v_279828255_1 = [];

let v_279928260_1 = [];

let v_280228271_1 = [];

let v_280028264_1 = [];

let v_280128268_1 = [];

let authify = appContext.manager.create("Authify2652", v_280528279_1, v_280428275_1, v_279828255_1, v_279928260_1, v_280228271_1, v_280028264_1, v_280128268_1, 0);
authify.setUniqFields();
appContext.manager.instances.set(authify.__id, authify);
authify_ = authify;
try {

let v_280728290_1 = [];
let sample_seq = appContext.manager.create("AuthifySampleSeq2696", v_280728290_1);
sample_seq.setUniqFields();
appContext.manager.instances.set(sample_seq.__id, sample_seq);

sample_seq.setParent(authify);
authify.sample_seq.push(sample_seq);
appContext.state_tracker.notify(authify.__sample_seq_state_uniq_id);

appContext.manager._save();

} catch (err) {

}
try {

let v_280828304_1 = [];
let project_seq = appContext.manager.create("AuthifyProjectSeq2708", v_280828304_1);
project_seq.setUniqFields();
appContext.manager.instances.set(project_seq.__id, project_seq);

project_seq.setParent(authify);
authify.project_seq.push(project_seq);
appContext.state_tracker.notify(authify.__project_seq_state_uniq_id);

appContext.manager._save();

} catch (err) {

}
appContext.manager._save();

} catch (err) {

}
}



}
window.addEventListener("load", async () => {
appContext._id_str = 275582;
main();
if (appContext.rootElement) {
await pre_defined_traverseAndExecute();


appContext.store.router.syncUrlState();
}


let v_225722583_1 = "puvi".toPascalCase();

let v_225722576_1 = ["https://om-ui.lzstratus.com/fonts/", v_225722583_1, ".ttf"];
let v_225722575_1 = v_225722576_1.join("");
try{let fontSet = [["puvi", v_225722575_1]];
await Promise.all(fontSet.map(([family, url]) => loadFont(family, url)));}
catch(e){console.error('Error loading fonts:', e);}
requestAnimationFrame(()=>{_updateLayerInfo_();})
});

window.addEventListener('resize', e => _updateLayerInfo_?.(e));