sap.ui.define([
    "com/ui5/trng/sapui5bootcampactivity08/controller/BaseController",
    "com/ui5/trng/sapui5bootcampactivity08/utils/Constants"
], (BaseController, Constants) => {
    "use strict";

    return BaseController.extend("com.ui5.trng.sapui5bootcampactivity08.controller.Details", {
        onInit() {
            let oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute(Constants.ROUTE.Details).attachPatternMatched(this._onPatternMatched, this);
        },

        /**
         * Event handler for to details page
         * @public
         * @param {sap.ui.base.Event} [oEvent] the event handler
         */
        _onPatternMatched: function(oEvent){
            let oView = this.getView();
            let sEmployeeId = oEvent.getParameter(Constants.PARAM.arguments).employeeId;

            // Bind the view to the specific employee data
            oView.bindElement({
                path: "" + Constants.ENTITY_EMP.Name + "(" + sEmployeeId + ")",
            });
        }
    });
});