gdjs.manualCode = {};
gdjs.manualCode.localVariables = [];
gdjs.manualCode.idToCallbackMap = new Map();


gdjs.manualCode.eventsList0 = function(runtimeScene) {

};

gdjs.manualCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();


gdjs.manualCode.eventsList0(runtimeScene);


return;

}

gdjs['manualCode'] = gdjs.manualCode;
