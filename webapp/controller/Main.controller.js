sap.ui.define([
    "com/ui5/trng/sapui5bootcampactivity08/controller/BaseController",
    "com/ui5/trng/sapui5bootcampactivity08/utils/Constants"
], (BaseController, Constants) => {
    "use strict";

    return BaseController.extend("com.ui5.trng.sapui5bootcampactivity08.controller.Main", {
        onInit() {
        },

        /**
         * Event handler for to details page
         * @public
         * @param {sap.ui.base.Event} [oEvent] the event handler
         */
        _onListItemPress: function (oEvent) {
            const oItem = oEvent.getSource();
            const oBindingContext = oItem.getBindingContext();
            const oRouter = this.getOwnerComponent().getRouter();

            const sEmployeeId = oBindingContext.getProperty(Constants.FIELD.EmployeeID); 

            //Navigate to details page
            oRouter.navTo(Constants.ROUTE.Details, { employeeId: sEmployeeId });
		},
    });
});