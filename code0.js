gdjs.menuCode = {};
gdjs.menuCode.localVariables = [];
gdjs.menuCode.idToCallbackMap = new Map();
gdjs.menuCode.GDNewTiledSpriteObjects1= [];
gdjs.menuCode.GDNewTiledSpriteObjects2= [];
gdjs.menuCode.GDbotaoObjects1= [];
gdjs.menuCode.GDbotaoObjects2= [];
gdjs.menuCode.GDIniciarObjects1= [];
gdjs.menuCode.GDIniciarObjects2= [];
gdjs.menuCode.GDFecharObjects1= [];
gdjs.menuCode.GDFecharObjects2= [];
gdjs.menuCode.GDNewTextObjects1= [];
gdjs.menuCode.GDNewTextObjects2= [];
gdjs.menuCode.GDPirataObjects1= [];
gdjs.menuCode.GDPirataObjects2= [];
gdjs.menuCode.GDpocaoObjects1= [];
gdjs.menuCode.GDpocaoObjects2= [];


gdjs.menuCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "bgm_menu.mp3", true, 50, 1);
}
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Iniciar"), gdjs.menuCode.GDIniciarObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.menuCode.GDIniciarObjects1.length;i<l;++i) {
    if ( gdjs.menuCode.GDIniciarObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.menuCode.GDIniciarObjects1[k] = gdjs.menuCode.GDIniciarObjects1[i];
        ++k;
    }
}
gdjs.menuCode.GDIniciarObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "fase1");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fechar"), gdjs.menuCode.GDFecharObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.menuCode.GDFecharObjects1.length;i<l;++i) {
    if ( gdjs.menuCode.GDFecharObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.menuCode.GDFecharObjects1[k] = gdjs.menuCode.GDFecharObjects1[i];
        ++k;
    }
}
gdjs.menuCode.GDFecharObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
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

gdjs.menuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.menuCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.menuCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.menuCode.GDbotaoObjects1.length = 0;
gdjs.menuCode.GDbotaoObjects2.length = 0;
gdjs.menuCode.GDIniciarObjects1.length = 0;
gdjs.menuCode.GDIniciarObjects2.length = 0;
gdjs.menuCode.GDFecharObjects1.length = 0;
gdjs.menuCode.GDFecharObjects2.length = 0;
gdjs.menuCode.GDNewTextObjects1.length = 0;
gdjs.menuCode.GDNewTextObjects2.length = 0;
gdjs.menuCode.GDPirataObjects1.length = 0;
gdjs.menuCode.GDPirataObjects2.length = 0;
gdjs.menuCode.GDpocaoObjects1.length = 0;
gdjs.menuCode.GDpocaoObjects2.length = 0;

gdjs.menuCode.eventsList0(runtimeScene);
gdjs.menuCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.menuCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.menuCode.GDbotaoObjects1.length = 0;
gdjs.menuCode.GDbotaoObjects2.length = 0;
gdjs.menuCode.GDIniciarObjects1.length = 0;
gdjs.menuCode.GDIniciarObjects2.length = 0;
gdjs.menuCode.GDFecharObjects1.length = 0;
gdjs.menuCode.GDFecharObjects2.length = 0;
gdjs.menuCode.GDNewTextObjects1.length = 0;
gdjs.menuCode.GDNewTextObjects2.length = 0;
gdjs.menuCode.GDPirataObjects1.length = 0;
gdjs.menuCode.GDPirataObjects2.length = 0;
gdjs.menuCode.GDpocaoObjects1.length = 0;
gdjs.menuCode.GDpocaoObjects2.length = 0;


return;

}

gdjs['menuCode'] = gdjs.menuCode;
