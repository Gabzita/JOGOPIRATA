gdjs.finalCode = {};
gdjs.finalCode.localVariables = [];
gdjs.finalCode.idToCallbackMap = new Map();
gdjs.finalCode.GDNewTileMapObjects1= [];
gdjs.finalCode.GDNewTileMapObjects2= [];
gdjs.finalCode.GDbutaoObjects1= [];
gdjs.finalCode.GDbutaoObjects2= [];
gdjs.finalCode.GDNewTextObjects1= [];
gdjs.finalCode.GDNewTextObjects2= [];
gdjs.finalCode.GDPirataObjects1= [];
gdjs.finalCode.GDPirataObjects2= [];
gdjs.finalCode.GDpocaoObjects1= [];
gdjs.finalCode.GDpocaoObjects2= [];


gdjs.finalCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "menu", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "633965__fejluh__i-shall-horau-1.wav", false, 50, 1);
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

gdjs.finalCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.finalCode.GDNewTileMapObjects1.length = 0;
gdjs.finalCode.GDNewTileMapObjects2.length = 0;
gdjs.finalCode.GDbutaoObjects1.length = 0;
gdjs.finalCode.GDbutaoObjects2.length = 0;
gdjs.finalCode.GDNewTextObjects1.length = 0;
gdjs.finalCode.GDNewTextObjects2.length = 0;
gdjs.finalCode.GDPirataObjects1.length = 0;
gdjs.finalCode.GDPirataObjects2.length = 0;
gdjs.finalCode.GDpocaoObjects1.length = 0;
gdjs.finalCode.GDpocaoObjects2.length = 0;

gdjs.finalCode.eventsList0(runtimeScene);
gdjs.finalCode.GDNewTileMapObjects1.length = 0;
gdjs.finalCode.GDNewTileMapObjects2.length = 0;
gdjs.finalCode.GDbutaoObjects1.length = 0;
gdjs.finalCode.GDbutaoObjects2.length = 0;
gdjs.finalCode.GDNewTextObjects1.length = 0;
gdjs.finalCode.GDNewTextObjects2.length = 0;
gdjs.finalCode.GDPirataObjects1.length = 0;
gdjs.finalCode.GDPirataObjects2.length = 0;
gdjs.finalCode.GDpocaoObjects1.length = 0;
gdjs.finalCode.GDpocaoObjects2.length = 0;


return;

}

gdjs['finalCode'] = gdjs.finalCode;
