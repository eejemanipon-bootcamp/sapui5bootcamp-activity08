sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "com/ui5/trng/sapui5bootcampactivity08/utils/Constants"
], (Controller, Constants) => {
    "use strict";

    return Controller.extend("com.ui5.trng.sapui5bootcampactivity08.controller.BaseController", {
        /**
         * Convenience method for instantiating and opening the first dialog
         * @public
         */
        onBtnPressFirstDialog: function(){
            if (!this.oFirstDialog) {
                this.oFirstDialog = this.loadFragment({
                    name: Constants.FRAGMENT.FirstDialog
                });
            } 
            this.oFirstDialog.then(function(oFirstDialog) {
                oFirstDialog.open();
            });
        },

        /**
         * Convenience method for instantiating and opening the second dialog
         * @public
         */
        onBtnPressSecondDialog: function(){
            if (!this.oSecondDialog) {
                this.oSecondDialog = this.loadFragment({
                    name: Constants.FRAGMENT.SecondDialog
                });
            } 
            this.oSecondDialog.then(function(oSecondDialog) {
                oSecondDialog.open();
            });
        },

        /**
         * Convenience method for closing dialog
         * @public
         */
        onBtnCloseDialog: function(oEvent){
            oEvent.getSource().getParent().close();
        }
    });
});