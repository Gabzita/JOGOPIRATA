gdjs.fase1Code = {};
gdjs.fase1Code.localVariables = [];
gdjs.fase1Code.idToCallbackMap = new Map();
gdjs.fase1Code.GDNewTileMapObjects1= [];
gdjs.fase1Code.GDNewTileMapObjects2= [];
gdjs.fase1Code.GDNewTiledSpriteObjects1= [];
gdjs.fase1Code.GDNewTiledSpriteObjects2= [];
gdjs.fase1Code.GDNewTileMap2Objects1= [];
gdjs.fase1Code.GDNewTileMap2Objects2= [];
gdjs.fase1Code.GDpalmeiras_95951Objects1= [];
gdjs.fase1Code.GDpalmeiras_95951Objects2= [];
gdjs.fase1Code.GDpalmeirra1Objects1= [];
gdjs.fase1Code.GDpalmeirra1Objects2= [];
gdjs.fase1Code.GDpalmeira_95953Objects1= [];
gdjs.fase1Code.GDpalmeira_95953Objects2= [];
gdjs.fase1Code.GDespinhosObjects1= [];
gdjs.fase1Code.GDespinhosObjects2= [];
gdjs.fase1Code.GDvidaObjects1= [];
gdjs.fase1Code.GDvidaObjects2= [];
gdjs.fase1Code.GDvida2Objects1= [];
gdjs.fase1Code.GDvida2Objects2= [];
gdjs.fase1Code.GDvida3Objects1= [];
gdjs.fase1Code.GDvida3Objects2= [];
gdjs.fase1Code.GDsem_9595vida_9595Objects1= [];
gdjs.fase1Code.GDsem_9595vida_9595Objects2= [];
gdjs.fase1Code.GDsem_9595vida_95952Objects1= [];
gdjs.fase1Code.GDsem_9595vida_95952Objects2= [];
gdjs.fase1Code.GDsem_9595vida_95953Objects1= [];
gdjs.fase1Code.GDsem_9595vida_95953Objects2= [];
gdjs.fase1Code.GDagua_9595Objects1= [];
gdjs.fase1Code.GDagua_9595Objects2= [];
gdjs.fase1Code.GDaguasObjects1= [];
gdjs.fase1Code.GDaguasObjects2= [];
gdjs.fase1Code.GDcarangueijoObjects1= [];
gdjs.fase1Code.GDcarangueijoObjects2= [];
gdjs.fase1Code.GDpassaroObjects1= [];
gdjs.fase1Code.GDpassaroObjects2= [];
gdjs.fase1Code.GDtiroObjects1= [];
gdjs.fase1Code.GDtiroObjects2= [];
gdjs.fase1Code.GD_9595patrickObjects1= [];
gdjs.fase1Code.GD_9595patrickObjects2= [];
gdjs.fase1Code.GDmanivelaObjects1= [];
gdjs.fase1Code.GDmanivelaObjects2= [];
gdjs.fase1Code.GDmoedaObjects1= [];
gdjs.fase1Code.GDmoedaObjects2= [];
gdjs.fase1Code.GDcaveira_9595Objects1= [];
gdjs.fase1Code.GDcaveira_9595Objects2= [];
gdjs.fase1Code.GDpocao_9595vidaObjects1= [];
gdjs.fase1Code.GDpocao_9595vidaObjects2= [];
gdjs.fase1Code.GDvidoObjects1= [];
gdjs.fase1Code.GDvidoObjects2= [];
gdjs.fase1Code.GDvido2Objects1= [];
gdjs.fase1Code.GDvido2Objects2= [];
gdjs.fase1Code.GDvido3Objects1= [];
gdjs.fase1Code.GDvido3Objects2= [];
gdjs.fase1Code.GDsem_9595vidoObjects1= [];
gdjs.fase1Code.GDsem_9595vidoObjects2= [];
gdjs.fase1Code.GDsem_9595vido2Objects1= [];
gdjs.fase1Code.GDsem_9595vido2Objects2= [];
gdjs.fase1Code.GDsem_9595vido3Objects1= [];
gdjs.fase1Code.GDsem_9595vido3Objects2= [];
gdjs.fase1Code.GDPirataObjects1= [];
gdjs.fase1Code.GDPirataObjects2= [];
gdjs.fase1Code.GDpocaoObjects1= [];
gdjs.fase1Code.GDpocaoObjects2= [];


gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects = Hashtable.newFrom({"Pirata": gdjs.fase1Code.GDPirataObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDespinhosObjects1Objects = Hashtable.newFrom({"espinhos": gdjs.fase1Code.GDespinhosObjects1});
gdjs.fase1Code.asyncCallback11986580 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.fase1Code.localVariables);
gdjs.fase1Code.localVariables.length = 0;
}
gdjs.fase1Code.idToCallbackMap.set(11986580, gdjs.fase1Code.asyncCallback11986580);
gdjs.fase1Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.fase1Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.fase1Code.asyncCallback11986580(runtimeScene, asyncObjectsList)), 11986580, asyncObjectsList);
}
}

}


};gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects = Hashtable.newFrom({"Pirata": gdjs.fase1Code.GDPirataObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDaguasObjects1Objects = Hashtable.newFrom({"aguas": gdjs.fase1Code.GDaguasObjects1});
gdjs.fase1Code.asyncCallback11987044 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.fase1Code.localVariables);
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "fase1");
}
gdjs.fase1Code.localVariables.length = 0;
}
gdjs.fase1Code.idToCallbackMap.set(11987044, gdjs.fase1Code.asyncCallback11987044);
gdjs.fase1Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.fase1Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.fase1Code.asyncCallback11987044(runtimeScene, asyncObjectsList)), 11987044, asyncObjectsList);
}
}

}


};gdjs.fase1Code.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewTileMap2"), gdjs.fase1Code.GDNewTileMap2Objects1);
/* Reuse gdjs.fase1Code.GDcarangueijoObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.fase1Code.GDNewTileMap2Objects1.length;i<l;++i) {
    if ( gdjs.fase1Code.GDNewTileMap2Objects1[i].isCollidingWithPoint((( gdjs.fase1Code.GDcarangueijoObjects1.length === 0 ) ? 0 :gdjs.fase1Code.GDcarangueijoObjects1[0].getPointX("Checker")), (( gdjs.fase1Code.GDcarangueijoObjects1.length === 0 ) ? 0 :gdjs.fase1Code.GDcarangueijoObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.fase1Code.GDNewTileMap2Objects1[k] = gdjs.fase1Code.GDNewTileMap2Objects1[i];
        ++k;
    }
}
gdjs.fase1Code.GDNewTileMap2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDcarangueijoObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDcarangueijoObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDcarangueijoObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.fase1Code.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewTileMap2"), gdjs.fase1Code.GDNewTileMap2Objects1);
/* Reuse gdjs.fase1Code.GDcarangueijoObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.fase1Code.GDNewTileMap2Objects1.length;i<l;++i) {
    if ( gdjs.fase1Code.GDNewTileMap2Objects1[i].isCollidingWithPoint((( gdjs.fase1Code.GDcarangueijoObjects1.length === 0 ) ? 0 :gdjs.fase1Code.GDcarangueijoObjects1[0].getPointX("Checker")), (( gdjs.fase1Code.GDcarangueijoObjects1.length === 0 ) ? 0 :gdjs.fase1Code.GDcarangueijoObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.fase1Code.GDNewTileMap2Objects1[k] = gdjs.fase1Code.GDNewTileMap2Objects1[i];
        ++k;
    }
}
gdjs.fase1Code.GDNewTileMap2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDcarangueijoObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDcarangueijoObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDcarangueijoObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects = Hashtable.newFrom({"Pirata": gdjs.fase1Code.GDPirataObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcarangueijoObjects1Objects = Hashtable.newFrom({"carangueijo": gdjs.fase1Code.GDcarangueijoObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects = Hashtable.newFrom({"Pirata": gdjs.fase1Code.GDPirataObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpocaoObjects1Objects = Hashtable.newFrom({"pocao": gdjs.fase1Code.GDpocaoObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects = Hashtable.newFrom({"Pirata": gdjs.fase1Code.GDPirataObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDtiroObjects1Objects = Hashtable.newFrom({"tiro": gdjs.fase1Code.GDtiroObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects = Hashtable.newFrom({"Pirata": gdjs.fase1Code.GDPirataObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDmanivelaObjects1Objects = Hashtable.newFrom({"manivela": gdjs.fase1Code.GDmanivelaObjects1});
gdjs.fase1Code.asyncCallback11995884 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.fase1Code.localVariables);
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "final");
}
gdjs.fase1Code.localVariables.length = 0;
}
gdjs.fase1Code.idToCallbackMap.set(11995884, gdjs.fase1Code.asyncCallback11995884);
gdjs.fase1Code.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.fase1Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.5), (runtimeScene) => (gdjs.fase1Code.asyncCallback11995884(runtimeScene, asyncObjectsList)), 11995884, asyncObjectsList);
}
}

}


};gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects = Hashtable.newFrom({"Pirata": gdjs.fase1Code.GDPirataObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GD_95959595patrickObjects1Objects = Hashtable.newFrom({"_patrick": gdjs.fase1Code.GD_9595patrickObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects = Hashtable.newFrom({"Pirata": gdjs.fase1Code.GDPirataObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDmoedaObjects1Objects = Hashtable.newFrom({"moeda": gdjs.fase1Code.GDmoedaObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects = Hashtable.newFrom({"Pirata": gdjs.fase1Code.GDPirataObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcaveira_95959595Objects1Objects = Hashtable.newFrom({"caveira_": gdjs.fase1Code.GDcaveira_9595Objects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects = Hashtable.newFrom({"Pirata": gdjs.fase1Code.GDPirataObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpocao_95959595vidaObjects1Objects = Hashtable.newFrom({"pocao_vida": gdjs.fase1Code.GDpocao_9595vidaObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDsem_95959595vida_95959595Objects1Objects = Hashtable.newFrom({"sem_vida_": gdjs.fase1Code.GDsem_9595vida_9595Objects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDsem_95959595vida_959595952Objects1Objects = Hashtable.newFrom({"sem_vida_2": gdjs.fase1Code.GDsem_9595vida_95952Objects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDsem_95959595vida_959595953Objects1Objects = Hashtable.newFrom({"sem_vida_3": gdjs.fase1Code.GDsem_9595vida_95953Objects1});
gdjs.fase1Code.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 2, "", 0);
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "bgm_action_3.mp3", true, 50, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "NumpadRight");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);
{for(var i = 0, len = gdjs.fase1Code.GDPirataObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDPirataObjects1[i].getBehavior("Animation").setAnimationName("Run");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);
gdjs.copyArray(runtimeScene.getObjects("espinhos"), gdjs.fase1Code.GDespinhosObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDespinhosObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDPirataObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDPirataObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDPirataObjects1[i].getBehavior("Animation").setAnimationName("Hit");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.fase1Code.GDPirataObjects1.length;i<l;++i) {
    if ( gdjs.fase1Code.GDPirataObjects1[i].getBehavior("Animation").getAnimationName() == "Hit" ) {
        isConditionTrue_0 = true;
        gdjs.fase1Code.GDPirataObjects1[k] = gdjs.fase1Code.GDPirataObjects1[i];
        ++k;
    }
}
gdjs.fase1Code.GDPirataObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11983812);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).sub(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).sub(1);
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "change-408426.mp3", false, 30, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("sem_vida_"), gdjs.fase1Code.GDsem_9595vida_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("vida"), gdjs.fase1Code.GDvidaObjects1);
{for(var i = 0, len = gdjs.fase1Code.GDvidaObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDvidaObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.fase1Code.GDsem_9595vida_9595Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDsem_9595vida_9595Objects1[i].setPosition(29,33);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("sem_vida_2"), gdjs.fase1Code.GDsem_9595vida_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("vida2"), gdjs.fase1Code.GDvida2Objects1);
{for(var i = 0, len = gdjs.fase1Code.GDvida2Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDvida2Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.fase1Code.GDsem_9595vida_95952Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDsem_9595vida_95952Objects1[i].setPosition(84,33);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("sem_vida_3"), gdjs.fase1Code.GDsem_9595vida_95953Objects1);
gdjs.copyArray(runtimeScene.getObjects("vida3"), gdjs.fase1Code.GDvida3Objects1);
{for(var i = 0, len = gdjs.fase1Code.GDvida3Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDvida3Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.fase1Code.GDsem_9595vida_95953Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDsem_9595vida_95953Objects1[i].setPosition(139,33);
}
}

{ //Subevents
gdjs.fase1Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);
gdjs.copyArray(runtimeScene.getObjects("aguas"), gdjs.fase1Code.GDaguasObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDaguasObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.fase1Code.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("carangueijo"), gdjs.fase1Code.GDcarangueijoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.fase1Code.GDcarangueijoObjects1.length;i<l;++i) {
    if ( gdjs.fase1Code.GDcarangueijoObjects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.fase1Code.GDcarangueijoObjects1[k] = gdjs.fase1Code.GDcarangueijoObjects1[i];
        ++k;
    }
}
gdjs.fase1Code.GDcarangueijoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDcarangueijoObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDcarangueijoObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDcarangueijoObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.fase1Code.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("carangueijo"), gdjs.fase1Code.GDcarangueijoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.fase1Code.GDcarangueijoObjects1.length;i<l;++i) {
    if ( !(gdjs.fase1Code.GDcarangueijoObjects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.fase1Code.GDcarangueijoObjects1[k] = gdjs.fase1Code.GDcarangueijoObjects1[i];
        ++k;
    }
}
gdjs.fase1Code.GDcarangueijoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDcarangueijoObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDcarangueijoObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDcarangueijoObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.fase1Code.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);
gdjs.copyArray(runtimeScene.getObjects("carangueijo"), gdjs.fase1Code.GDcarangueijoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcarangueijoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDPirataObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDPirataObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDPirataObjects1[i].getBehavior("Animation").setAnimationName("Hit");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);
gdjs.copyArray(runtimeScene.getObjects("pocao"), gdjs.fase1Code.GDpocaoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpocaoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDPirataObjects1 */
/* Reuse gdjs.fase1Code.GDpocaoObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDpocaoObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDpocaoObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.fase1Code.GDPirataObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDPirataObjects1[i].getBehavior("PlatformerObject").setAcceleration(gdjs.fase1Code.GDPirataObjects1[i].getBehavior("PlatformerObject").getAcceleration() + (100));
}
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "810755__mokasza__level-up-03.mp3", false, 40, 1);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("tiro"), gdjs.fase1Code.GDtiroObjects1);
{for(var i = 0, len = gdjs.fase1Code.GDtiroObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDtiroObjects1[i].addForceTowardPosition(3116, 355, 150, 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("tiro"), gdjs.fase1Code.GDtiroObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.fase1Code.GDtiroObjects1.length;i<l;++i) {
    if ( gdjs.fase1Code.GDtiroObjects1[i].getX() == 3116 ) {
        isConditionTrue_0 = true;
        gdjs.fase1Code.GDtiroObjects1[k] = gdjs.fase1Code.GDtiroObjects1[i];
        ++k;
    }
}
gdjs.fase1Code.GDtiroObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDtiroObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDtiroObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDtiroObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.fase1Code.GDtiroObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDtiroObjects1[i].setPosition(3825,363);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);
gdjs.copyArray(runtimeScene.getObjects("tiro"), gdjs.fase1Code.GDtiroObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDtiroObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDPirataObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDPirataObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDPirataObjects1[i].getBehavior("Animation").setAnimationName("Hit");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);
gdjs.copyArray(runtimeScene.getObjects("_patrick"), gdjs.fase1Code.GD_9595patrickObjects1);
{for(var i = 0, len = gdjs.fase1Code.GD_9595patrickObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GD_9595patrickObjects1[i].addForceTowardObject((gdjs.fase1Code.GDPirataObjects1.length !== 0 ? gdjs.fase1Code.GDPirataObjects1[0] : null), 222, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);
gdjs.copyArray(runtimeScene.getObjects("manivela"), gdjs.fase1Code.GDmanivelaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDmanivelaObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDmanivelaObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDmanivelaObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDmanivelaObjects1[i].getBehavior("Animation").setAnimationName("Turn ");
}
}

{ //Subevents
gdjs.fase1Code.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);
gdjs.copyArray(runtimeScene.getObjects("_patrick"), gdjs.fase1Code.GD_9595patrickObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GD_95959595patrickObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDPirataObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDPirataObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDPirataObjects1[i].getBehavior("Animation").setAnimationName("Hit");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);
gdjs.copyArray(runtimeScene.getObjects("moeda"), gdjs.fase1Code.GDmoedaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDmoedaObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDmoedaObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDmoedaObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDmoedaObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "336913__the-sacha-rush__coin1.wav", false, 40, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);
gdjs.copyArray(runtimeScene.getObjects("caveira_"), gdjs.fase1Code.GDcaveira_9595Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcaveira_95959595Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDPirataObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDPirataObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDPirataObjects1[i].getBehavior("Animation").setAnimationName("Hit");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);
gdjs.copyArray(runtimeScene.getObjects("caveira_"), gdjs.fase1Code.GDcaveira_9595Objects1);
{for(var i = 0, len = gdjs.fase1Code.GDcaveira_9595Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDcaveira_9595Objects1[i].addPolarForce(gdjs.evtTools.common.angleBetweenPositions((gdjs.fase1Code.GDcaveira_9595Objects1[i].getPointX("")), (gdjs.fase1Code.GDcaveira_9595Objects1[i].getPointY("")), (( gdjs.fase1Code.GDPirataObjects1.length === 0 ) ? 0 :gdjs.fase1Code.GDPirataObjects1[0].getPointX("")), (( gdjs.fase1Code.GDPirataObjects1.length === 0 ) ? 0 :gdjs.fase1Code.GDPirataObjects1[0].getPointY(""))), 5, 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pirata"), gdjs.fase1Code.GDPirataObjects1);
gdjs.copyArray(runtimeScene.getObjects("pocao_vida"), gdjs.fase1Code.GDpocao_9595vidaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDPirataObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpocao_95959595vidaObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDpocao_9595vidaObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDpocao_9595vidaObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDpocao_9595vidaObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).add(1);
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "827578__timpryor__mobileui_coins.mp3", false, 40, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("sem_vida_"), gdjs.fase1Code.GDsem_9595vida_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("vido"), gdjs.fase1Code.GDvidoObjects1);
{for(var i = 0, len = gdjs.fase1Code.GDsem_9595vida_9595Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDsem_9595vida_9595Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.fase1Code.GDvidoObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDvidoObjects1[i].setPosition(29,33);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("sem_vida_2"), gdjs.fase1Code.GDsem_9595vida_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("vido2"), gdjs.fase1Code.GDvido2Objects1);
{for(var i = 0, len = gdjs.fase1Code.GDsem_9595vida_95952Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDsem_9595vida_95952Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.fase1Code.GDvido2Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDvido2Objects1[i].setPosition(84,33);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("sem_vida_3"), gdjs.fase1Code.GDsem_9595vida_95953Objects1);
gdjs.copyArray(runtimeScene.getObjects("vido3"), gdjs.fase1Code.GDvido3Objects1);
{for(var i = 0, len = gdjs.fase1Code.GDsem_9595vida_95953Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDsem_9595vida_95953Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.fase1Code.GDvido3Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDvido3Objects1[i].setPosition(139,33);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 0);
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "fase1");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("vido"), gdjs.fase1Code.GDvidoObjects1);
gdjs.fase1Code.GDsem_9595vida_9595Objects1.length = 0;

{for(var i = 0, len = gdjs.fase1Code.GDvidoObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDvidoObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDsem_95959595vida_95959595Objects1Objects, 29, 33, "UI");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("vido2"), gdjs.fase1Code.GDvido2Objects1);
gdjs.fase1Code.GDsem_9595vida_95952Objects1.length = 0;

{for(var i = 0, len = gdjs.fase1Code.GDvido2Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDvido2Objects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDsem_95959595vida_959595952Objects1Objects, 84, 33, "UI");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("vido3"), gdjs.fase1Code.GDvido3Objects1);
gdjs.fase1Code.GDsem_9595vida_95953Objects1.length = 0;

{for(var i = 0, len = gdjs.fase1Code.GDvido3Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDvido3Objects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDsem_95959595vida_959595953Objects1Objects, 139, 33, "UI");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Escape");
if (isConditionTrue_0) {
{gdjs.evtTools.window.setFullScreen(runtimeScene, false, true);
}
}

}


};

gdjs.fase1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.fase1Code.GDNewTileMapObjects1.length = 0;
gdjs.fase1Code.GDNewTileMapObjects2.length = 0;
gdjs.fase1Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.fase1Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.fase1Code.GDNewTileMap2Objects1.length = 0;
gdjs.fase1Code.GDNewTileMap2Objects2.length = 0;
gdjs.fase1Code.GDpalmeiras_95951Objects1.length = 0;
gdjs.fase1Code.GDpalmeiras_95951Objects2.length = 0;
gdjs.fase1Code.GDpalmeirra1Objects1.length = 0;
gdjs.fase1Code.GDpalmeirra1Objects2.length = 0;
gdjs.fase1Code.GDpalmeira_95953Objects1.length = 0;
gdjs.fase1Code.GDpalmeira_95953Objects2.length = 0;
gdjs.fase1Code.GDespinhosObjects1.length = 0;
gdjs.fase1Code.GDespinhosObjects2.length = 0;
gdjs.fase1Code.GDvidaObjects1.length = 0;
gdjs.fase1Code.GDvidaObjects2.length = 0;
gdjs.fase1Code.GDvida2Objects1.length = 0;
gdjs.fase1Code.GDvida2Objects2.length = 0;
gdjs.fase1Code.GDvida3Objects1.length = 0;
gdjs.fase1Code.GDvida3Objects2.length = 0;
gdjs.fase1Code.GDsem_9595vida_9595Objects1.length = 0;
gdjs.fase1Code.GDsem_9595vida_9595Objects2.length = 0;
gdjs.fase1Code.GDsem_9595vida_95952Objects1.length = 0;
gdjs.fase1Code.GDsem_9595vida_95952Objects2.length = 0;
gdjs.fase1Code.GDsem_9595vida_95953Objects1.length = 0;
gdjs.fase1Code.GDsem_9595vida_95953Objects2.length = 0;
gdjs.fase1Code.GDagua_9595Objects1.length = 0;
gdjs.fase1Code.GDagua_9595Objects2.length = 0;
gdjs.fase1Code.GDaguasObjects1.length = 0;
gdjs.fase1Code.GDaguasObjects2.length = 0;
gdjs.fase1Code.GDcarangueijoObjects1.length = 0;
gdjs.fase1Code.GDcarangueijoObjects2.length = 0;
gdjs.fase1Code.GDpassaroObjects1.length = 0;
gdjs.fase1Code.GDpassaroObjects2.length = 0;
gdjs.fase1Code.GDtiroObjects1.length = 0;
gdjs.fase1Code.GDtiroObjects2.length = 0;
gdjs.fase1Code.GD_9595patrickObjects1.length = 0;
gdjs.fase1Code.GD_9595patrickObjects2.length = 0;
gdjs.fase1Code.GDmanivelaObjects1.length = 0;
gdjs.fase1Code.GDmanivelaObjects2.length = 0;
gdjs.fase1Code.GDmoedaObjects1.length = 0;
gdjs.fase1Code.GDmoedaObjects2.length = 0;
gdjs.fase1Code.GDcaveira_9595Objects1.length = 0;
gdjs.fase1Code.GDcaveira_9595Objects2.length = 0;
gdjs.fase1Code.GDpocao_9595vidaObjects1.length = 0;
gdjs.fase1Code.GDpocao_9595vidaObjects2.length = 0;
gdjs.fase1Code.GDvidoObjects1.length = 0;
gdjs.fase1Code.GDvidoObjects2.length = 0;
gdjs.fase1Code.GDvido2Objects1.length = 0;
gdjs.fase1Code.GDvido2Objects2.length = 0;
gdjs.fase1Code.GDvido3Objects1.length = 0;
gdjs.fase1Code.GDvido3Objects2.length = 0;
gdjs.fase1Code.GDsem_9595vidoObjects1.length = 0;
gdjs.fase1Code.GDsem_9595vidoObjects2.length = 0;
gdjs.fase1Code.GDsem_9595vido2Objects1.length = 0;
gdjs.fase1Code.GDsem_9595vido2Objects2.length = 0;
gdjs.fase1Code.GDsem_9595vido3Objects1.length = 0;
gdjs.fase1Code.GDsem_9595vido3Objects2.length = 0;
gdjs.fase1Code.GDPirataObjects1.length = 0;
gdjs.fase1Code.GDPirataObjects2.length = 0;
gdjs.fase1Code.GDpocaoObjects1.length = 0;
gdjs.fase1Code.GDpocaoObjects2.length = 0;

gdjs.fase1Code.eventsList5(runtimeScene);
gdjs.fase1Code.GDNewTileMapObjects1.length = 0;
gdjs.fase1Code.GDNewTileMapObjects2.length = 0;
gdjs.fase1Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.fase1Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.fase1Code.GDNewTileMap2Objects1.length = 0;
gdjs.fase1Code.GDNewTileMap2Objects2.length = 0;
gdjs.fase1Code.GDpalmeiras_95951Objects1.length = 0;
gdjs.fase1Code.GDpalmeiras_95951Objects2.length = 0;
gdjs.fase1Code.GDpalmeirra1Objects1.length = 0;
gdjs.fase1Code.GDpalmeirra1Objects2.length = 0;
gdjs.fase1Code.GDpalmeira_95953Objects1.length = 0;
gdjs.fase1Code.GDpalmeira_95953Objects2.length = 0;
gdjs.fase1Code.GDespinhosObjects1.length = 0;
gdjs.fase1Code.GDespinhosObjects2.length = 0;
gdjs.fase1Code.GDvidaObjects1.length = 0;
gdjs.fase1Code.GDvidaObjects2.length = 0;
gdjs.fase1Code.GDvida2Objects1.length = 0;
gdjs.fase1Code.GDvida2Objects2.length = 0;
gdjs.fase1Code.GDvida3Objects1.length = 0;
gdjs.fase1Code.GDvida3Objects2.length = 0;
gdjs.fase1Code.GDsem_9595vida_9595Objects1.length = 0;
gdjs.fase1Code.GDsem_9595vida_9595Objects2.length = 0;
gdjs.fase1Code.GDsem_9595vida_95952Objects1.length = 0;
gdjs.fase1Code.GDsem_9595vida_95952Objects2.length = 0;
gdjs.fase1Code.GDsem_9595vida_95953Objects1.length = 0;
gdjs.fase1Code.GDsem_9595vida_95953Objects2.length = 0;
gdjs.fase1Code.GDagua_9595Objects1.length = 0;
gdjs.fase1Code.GDagua_9595Objects2.length = 0;
gdjs.fase1Code.GDaguasObjects1.length = 0;
gdjs.fase1Code.GDaguasObjects2.length = 0;
gdjs.fase1Code.GDcarangueijoObjects1.length = 0;
gdjs.fase1Code.GDcarangueijoObjects2.length = 0;
gdjs.fase1Code.GDpassaroObjects1.length = 0;
gdjs.fase1Code.GDpassaroObjects2.length = 0;
gdjs.fase1Code.GDtiroObjects1.length = 0;
gdjs.fase1Code.GDtiroObjects2.length = 0;
gdjs.fase1Code.GD_9595patrickObjects1.length = 0;
gdjs.fase1Code.GD_9595patrickObjects2.length = 0;
gdjs.fase1Code.GDmanivelaObjects1.length = 0;
gdjs.fase1Code.GDmanivelaObjects2.length = 0;
gdjs.fase1Code.GDmoedaObjects1.length = 0;
gdjs.fase1Code.GDmoedaObjects2.length = 0;
gdjs.fase1Code.GDcaveira_9595Objects1.length = 0;
gdjs.fase1Code.GDcaveira_9595Objects2.length = 0;
gdjs.fase1Code.GDpocao_9595vidaObjects1.length = 0;
gdjs.fase1Code.GDpocao_9595vidaObjects2.length = 0;
gdjs.fase1Code.GDvidoObjects1.length = 0;
gdjs.fase1Code.GDvidoObjects2.length = 0;
gdjs.fase1Code.GDvido2Objects1.length = 0;
gdjs.fase1Code.GDvido2Objects2.length = 0;
gdjs.fase1Code.GDvido3Objects1.length = 0;
gdjs.fase1Code.GDvido3Objects2.length = 0;
gdjs.fase1Code.GDsem_9595vidoObjects1.length = 0;
gdjs.fase1Code.GDsem_9595vidoObjects2.length = 0;
gdjs.fase1Code.GDsem_9595vido2Objects1.length = 0;
gdjs.fase1Code.GDsem_9595vido2Objects2.length = 0;
gdjs.fase1Code.GDsem_9595vido3Objects1.length = 0;
gdjs.fase1Code.GDsem_9595vido3Objects2.length = 0;
gdjs.fase1Code.GDPirataObjects1.length = 0;
gdjs.fase1Code.GDPirataObjects2.length = 0;
gdjs.fase1Code.GDpocaoObjects1.length = 0;
gdjs.fase1Code.GDpocaoObjects2.length = 0;


return;

}

gdjs['fase1Code'] = gdjs.fase1Code;
