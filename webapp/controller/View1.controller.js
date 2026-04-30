sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("listreport001.listreport.controller.View1", {
        onInit() {
        },

        onItemPress(event){
         console.log("Item Press event is trigger");

        },

        onSelectionChange(event){
          //console.log("selectionchange event is trigger");  

          const param = event.getParameter("listItem");
          const bindingcontext = param.getBindingContext();
          const obj = bindingcontext.getObject();
          console.log(obj);

        const selectedCont = event.getSource().getSelectedContexts();
        selectedCont.forEach(function(item) {
            console.log(item.getObject());
            
        }); 

        }

        
    });
});