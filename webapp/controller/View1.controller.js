sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("ui5app.controller.View1", {

        onInit: function () {

        },

        onItemSelected: function (oEvent) {

            var oSelectedItem = oEvent.getSource();

            var oContext = oSelectedItem.getBindingContext("ele_bind_emp_details");

            this.getView().bindElement({
                path: oContext.getPath(),
                model: "ele_bind_emp_details"
            });

        }

    });
});